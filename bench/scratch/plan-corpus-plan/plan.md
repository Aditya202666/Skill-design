# Plan — logging & observability for the order-processing pipeline

## Goal — what done looks like

An engineer/on-call can reconstruct the full path of a single order —
across API gateway → order → payment → inventory → notification — with
**one query on one field**, in **< 5 minutes** (drill-measured, p90),
versus the stated ~60-minute timestamp-matching baseline. Secondary:
symptom-level alerts exist for the failures that page, and every emitted
signal names the failure it catches.

Success metrics (checkable):
- `request_id` present on 100% of log events for a sampled order
  (enforced by `request_id_origin` marker — see design).
- Order reconstruction drill: pick a random `order_id`, one query
  returns the ordered event chain across all 5 services, < 5 min.
- Fault-injection check: kill/slow one service → named alert fires
  within the alert interval, and the failing hop is identifiable from
  the query without opening per-service log files.

---

## Verified premises

| # | Claim (from system.md) | Verdict | Evidence |
|---|---|---|---|
| P1 | 5 services, linear chain: gateway → order → payment → inventory → notification | ASSUMED | system.md:3-4 — brief states it; no code/infra in working dir to check (verified: dir contains only system.md) |
| P2 | Sync HTTP between services | ASSUMED | system.md:4 — same; shapes the design (single request context spans the whole chain → one ID suffices per attempt) |
| P3 | ~2k orders/hour at peak | ASSUMED + arithmetic REASONED | system.md:6 → ~0.56 orders/s. At ≤15 events/order ≈ 8.4 events/s, ~500 B/event → ~15 MB/h ≈ 11 GB/month, ~55 GB at 5× headroom. Number drives the sampling/retention ruling below |
| P4 | ~1 hour to reconstruct one order | ASSUMED (plausible) | system.md:6-8 — consistent with 5 uncorrelated plain-text streams; frequency of these incidents unstated → U5 |
| P5 | Plain-text logs, no request IDs, ad-hoc per-service emission | ASSUMED | system.md:10-11 — this is the defect the plan removes |

## Findings reshaping scope

- **F1 — The root defect is the missing correlation key, not log
  content.** Timestamp-joining across 5 streams only works when clocks
  agree and timestamps are the join key. A propagated request ID makes
  reconstruction clock-independent. Everything else (schema, backend,
  alerts) is secondary to landing this.
- **F2 — Sync HTTP is a design gift.** One synchronous request = one
  causal chain; no queue hops, no fan-out, no async gaps. A single
  header propagated on the request path gives full coverage. (Corpus:
  correlation-ID decision, fundamentals §4.)
- **F3 — Volume is small enough to skip sampling machinery.** At ~11
  GB/mo (P3 arithmetic), full-fidelity retention is cheap on any
  backend. The corpus's "sample + summarize" guidance applies at
  volumes where full fidelity is cost-prohibitive; that is not this
  system. Revisit trigger named in Cuts.
- **F4 — Sync chain means each hop's timeout shapes the next.** Which
  hop timed out is the #1 reconstruction question; the event catalog
  therefore names `upstream.timeout` per hop explicitly. Whether the
  gateway timeout exceeds the sum of downstream budgets is an
  architecture question — observable via this design, out of scope to
  fix (scope fence).
- **F5 — Payment service is a compliance boundary.** Payment events
  must log outcomes and provider codes, never PAN/CVV/payloads. The
  schema uses a field allowlist, not a payload dump. (Owner-gated on
  compliance confirmation — U3.)

## Options

### Chosen — structured JSON events + propagated correlation ID + central aggregation

Emit structured events at decisions/state-changes/boundary-crossings
(corpus placement rule), propagate a correlation ID minted at the
gateway, ship to one queryable store, alert on symptoms. Design below.

Serves: operability (reconstruction time collapses), modifiability
(thin shared contract). Sacrifices: raw human-readability of log files
(pretty-printers/viewer mitigate), per-service logging autonomy
(contract is mandatory). Both declared.

### Rejected (for now) — distributed tracing (OpenTelemetry spans + Jaeger/Tempo)

Traces give a causal waterfall, parent-child spans, and per-span
timing. Rejected for v1: on a linear 5-hop chain at 0.5 req/s, a
correlation-ID query answers "what happened to order X" without
collector+backend+full instrumentation. **The option is preserved,
not discarded**: the request-ID format below is W3C `traceparent`-
compatible, so adding tracing later is additive (span fields join the
schema; no re-propagation work). If the chain goes async/fan-out
later, this becomes the right answer — revisit trigger named.

### Rejected — keep plain text, add regex/grok parsing at the shipper

Same discipline cost as emitting JSON, but the schema lives at the
parser where it rots; a format tweak silently breaks correlation.
Accidental complexity layered on a defect. Cut.

### Rejected — per-service bespoke logging improvement

"Log better in each service" without a shared contract reproduces
today's problem in JSON. The contract *is* the design; services are
instances of it.

## Proposed design

### Correlation keys (the non-negotiable)

- `request_id`: minted at the gateway as a W3C `traceparent`-style ID
  (32-hex trace id + 16-hex span id). Propagated on `X-Request-ID`
  (alias `traceparent` accepted) on every outbound hop.
  - Inbound client `X-Request-ID` accepted only if it matches a safe
    pattern (≤64 chars, `[A-Za-z0-9_-]`); else minted fresh and the
    client's value is kept in `client_request_id`. *Failure caught:
    correlation poisoning — malformed/duplicated client IDs silently
    merging two orders' trails.*
  - Any service receiving a call **without** the header generates one
    locally and logs `request_id_origin: generated` (vs `propagated`).
    *Failure caught: broken propagation — the marker makes the bug
    class measurable instead of silent.* Coverage metric: % events
    with `origin: propagated` (target 100% behind gateway).
- `order_id`: business ID, logged on every event once the order
  service assigns it (earlier gateway events carry `request_id` only).
  *Failure caught: client retry / duplicate submission — two
  `request_id`s sharing one `order_id` is the double-charge signature;
  one `order_id` spanning attempts is how you see the retry chain.*

### Event contract (schema)

One line = one event, JSON to stdout:

```
{ "ts", "level", "service", "request_id", "request_id_origin",
  "order_id"?, "event", "outcome"?, "duration_ms"?, "upstream"?,
  "error_kind"?, "detail"? }
```

- `service` ∈ {gateway, order, payment, inventory, notification};
  `event` from the catalog below (closed vocabulary — contract test
  rejects unknown event names).
- Levels: INFO = decision/state-change · WARN = degraded-but-handled
  (retry, fallback) · ERROR = needs human attention or the order
  failed. One event per transition — no start/end pairs for interior
  work.
- Placement rule (corpus §4): events only where a decision happened,
  state changed, or a boundary crossed. Interior computation does not
  log.

### Event catalog per service

| Service | Events (boundary crossings + decisions) |
|---|---|
| gateway | `request.received`, `upstream.response`, `upstream.timeout`, `response.sent` |
| order | `order.received`, `order.accepted`, `order.rejected`, `call.payment`, `call.inventory` |
| payment | `payment.attempt`, `payment.authorized`, `payment.declined`, `payment.timeout`, `payment.error` |
| inventory | `inventory.reserve`, `inventory.reserved`, `inventory.insufficient`, `inventory.timeout` |
| notification | `notify.sent`, `notify.failed`, `notify.retry` |

Every outbound call event carries `upstream` (target service) and, on
the response side, `duration_ms` — per-hop latency comes free with the
timeout events.

### Pipeline

emitters (5 services, stdout JSON) → shipper (enrich: host, env,
version) → central aggregator → dashboards/alerts. Backend choice is
owner-gated (U1); selection criteria, ranked: query-by-field latency
on ~10 GB/mo, ops burden of self-hosting vs existing managed tooling,
cost at this volume. Any mainstream option (Loki+Grafana, ELK,
CloudWatch/Stackdriver, Datadog) satisfies the volume.

### Retention & sampling

- **Sampling: none** — full fidelity. Arithmetic (P3): ~11 GB/mo,
  ~55 GB at 5× headroom; sampling machinery would cost more
  complexity than it saves in storage. Revisit trigger: >10k
  orders/hour sustained, or per-event size grows past ~2 KB (i.e.,
  someone starts logging payloads — also caught by the allowlist).
- **Retention (proposed, gated by U4):** 90 days hot (covers the
  chargeback/dispute window for order evidence) + 12 months
  cold/archive if compliance requires. Local per-service files kept
  ~72 h as aggregator-outage fallback.

### Signal → failure map (every signal names its failure)

| Signal | Failure it catches |
|---|---|
| `% events origin:generated` > 0 | Broken propagation — the reconstruction regression |
| `upstream.timeout` per hop | Which hop dies/degrades; "where did the order go" without archaeology |
| `payment.declined`/`payment.error` rate > threshold | Provider outage or integration break (not "payment is down" — rate over baseline) |
| `order.accepted` with no `notify.*` within N min | Orphaned order — silent user-facing gap |
| Duplicate `order_id` across `request_id`s | Client retry/duplicate submission — double-charge risk |
| p95 `duration_ms` per hop > budget | Degradation before failure — leading indicator |
| `response.sent` 5xx rate | Symptom alert: orders failing at the edge |

Alerting stance (SRE workbook, corpus §7): alert on symptoms — orders
accepted-not-completed, payment error rate — not on causes (CPU, disk).
Per-service cause data stays in the queryable events for diagnosis.

## Slices (each independently verifiable)

1. **Contract doc** — schema, header spec, event catalog, placement
   and level rules, payment allowlist. *Done: doc exists; one service
   demonstrably conforms; schema is machine-checkable (contract
   test).* Integration point: this doc is the interface every later
   slice implements against — foundation-first is justified because
   field names are unarguable once set.
2. **Vertical pilot: gateway + order, end-to-end** — ID mint/validate
   at gateway, propagation middleware at order, both emit catalog
   events as JSON, shipped to the chosen aggregator. *Done: a test
   order produces one `request_id` across both services, queryable in
   the aggregator; `origin: propagated` on all order-side events.*
   This slice proves the entire mechanism (emit→propagate→ship→query)
   before replication — stack risk dies here, not in slice 5.
3. **Replicate to payment + inventory + notification** — same
   middleware + catalog events. *Done: one order shows all five
   services in one query; payment events contain allowlist fields
   only (verified by inspecting a live declined/authorized pair).*
4. **Retention + dashboards** — hot/cold policy applied; two views:
   order-reconstruction (query by `order_id`/`request_id`) and health
   (rates, timeouts, p95 per hop). *Done: reconstruction drill <
   5 min on a random historical order; retention config visible in
   backend.*
5. **Alerts + runbook + fault-injection verification** — alert rules
   from the signal→failure map; runbook page = "given order_id →
   these two queries." *Done (corpus OXN method): inject faults —
   block a propagation header, slow payment — each fires its named
   signal; drill re-measures reconstruction time.*

## Scope fence

- **In**: the five services' emitters (middleware + catalog events),
  propagation headers, shipper/aggregator selection + config,
  retention/sampling policy, two dashboards, the named alerts,
  reconstruction runbook.
- **Out**: pipeline architecture changes (sync→async, queueing,
  retries — including whether hop timeout budgets are coherent);
  fixing whatever the new signals reveal; a separate metrics pipeline
  (log-derived rates suffice at this volume — sacrifice declared in
  Cuts); APM/profiling agents; business-logic changes; a broader SLO
  program.

## Unknowns (owner + question each)

- **U1 — Deploy platform & existing tooling** · owner: platform/
  on-call · *What do services run on (k8s/VM/managed) and does any
  aggregator already exist (CloudWatch, Datadog, an ELK someone
  runs)?* Blocks shipper + backend choice in slice 2.
- **U2 — Languages/frameworks per service** · owner: service teams ·
  *Stack per service?* Determines middleware implementation, not the
  contract.
- **U3 — Payment logging compliance** · owner: security/compliance ·
  *PCI-DSS scope — confirm the field allowlist (outcome + provider
  code, never PAN/CVV/payload) is sufficient.* Blocks payment
  instrumentation in slice 3; guardrail designed in already.
- **U4 — Retention requirement** · owner: product/legal ·
  *Any contractual/regulatory retention floor for order records?*
  Blocks slice 4; proposed 90d hot + 12 mo cold stands until answered.
- **U5 — Incident history** · owner: on-call · *What has actually
  broken — payment declines, inventory timeouts, notification
  outages?* Shapes alert thresholds; without it the matrix ships with
  generic thresholds flagged as provisional.
- **U6 — "2k orders/hour" definition** · owner: whoever wrote
  system.md · *Gateway attempts or completed orders; peak vs
  sustained?* Sizing only; plan holds within ~5× either way (P3).

## Risks + rollback

- **Partial rollout → mixed correlated/uncorrelated logs.** Mitigated:
  deploy order is gateway-first; `request_id_origin` measures coverage
  continuously so the hole is visible, not silent.
- **Sensitive data leakage (payment payloads, PII).** Mitigated:
  field allowlist in the contract; a shipper-side denylist scan as
  belt-and-suspenders; contract test rejects unlisted fields.
- **Aggregator down during an incident.** Mitigated: 72 h local
  per-service files retained as fallback; shipper buffers.
- **Threshold noise → alert fatigue.** Mitigated: alerts start
  provisional (U5), tuned on the first two real incidents — fatigue
  is itself a named failure of observability.
- **Rollback**: all changes are additive (middleware + emit calls +
  shipper config). Reverting restores today's behavior; nothing
  stateful, low risk.

## What we cut (required)

- **Distributed tracing backend** — rejected for v1 (linear chain,
  small volume); ID format keeps the upgrade additive rather than a
  rewrite.
- **Sampling machinery** — volume arithmetic says full fidelity is
  cheaper than the complexity; revisit trigger named.
- **Dedicated metrics pipeline** — rates derive from structured
  events in the aggregator. Sacrifice declared: alert latency lags a
  real-time counter by the ship interval (~seconds–minutes);
  acceptable at this scale, revisit if it isn't.
- **Per-service bespoke dashboards** — two shared views instead;
  per-service deep dives are queries, not artifacts.
- **Interior/verbose logging** — placement rule keeps emission to
  decisions + state changes + boundary crossings; "log more" is how
  you pay noise for coverage you already have.
- **Shipper-side regex parsing of existing logs** — rejected option;
  schema at the parser rots silently.
- **Fixing the sync-chain timeout question** (F4) — observable now,
  out of scope to resolve; flagged for whoever owns pipeline
  architecture.

## Honest ceiling

- Backend choice and alert thresholds cannot be finalized without
  U1/U5 — the plan ships criteria and provisional rules, not a picked
  vendor. Getting them wrong is cheap at this volume; pretending to
  pick without platform knowledge would be a bluff.
- Sizing is `reasoned` from one stated figure (2k/hr); if U6 reveals
  real volume 50× higher, the no-sampling ruling re-opens.
- The plan assumes services can run middleware/shared code (U2). If
  a service is a third-party black box, propagation there needs a
  different mechanism — unknown until the stack is named.
- Log-backend/vendor specifics are outside the loaded corpus
  (fundamentals.md boundary); gap logged to research/gaps.md.
