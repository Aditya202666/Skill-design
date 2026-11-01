# Logging & observability plan — order-processing pipeline

## Context and goals

Five services on synchronous HTTP:

`API gateway → order → payment → inventory → notification`

~2k orders/hour at peak (~0.6 orders/sec — low volume). Today: plain-text
logs, no request IDs, ad-hoc fields per service. The concrete pain: on-call
spends ~1 hour matching timestamps across five log streams to reconstruct
one order.

**Primary goal:** answer "what happened to order X?" with one query in
under 2 minutes.

**Secondary goals:**
- Attribute a failure to a specific hop without guesswork.
- Dashboards + alerts that catch breakage before customers report it.
- Keep the door open to distributed tracing later without re-instrumenting.

**Non-goals for now:** metrics pipelines for business analytics,
high-throughput log infra (Kafka, sharded clusters), full OpenTelemetry
spans — all unnecessary at this scale.

## The core fix: end-to-end correlation

The one-hour reconstruction problem is entirely a correlation problem.
Fix that first; everything else is additive.

### Trace ID propagation (all services)

- The API gateway generates a `trace_id` (UUIDv4, or ULID if we want
  sortability) on every inbound request that lacks one. If a trusted
  upstream ever sends `X-Request-ID`, adopt it; otherwise mint.
- Every outbound HTTP call between services MUST carry:
  - `X-Request-ID: <trace_id>` — the end-to-end correlation key.
  - `X-Request-Start: <RFC3339 timestamp>` — when the gateway accepted
    the request. Lets every service emit `trace_offset_ms`, which makes
    cross-service ordering robust even under clock skew.
  - Optionally `traceparent`/`tracestate` (W3C Trace Context format)
    alongside — costs nothing now, makes a future move to real
    distributed tracing (OTel/Tempo/Jaeger) a config change, not a
    re-instrumentation.
- Every service puts `trace_id` in a request-scoped context
  (MDC/thread-local/`context.Context`/`AsyncLocalStorage` — whatever the
  stack provides) and the logging middleware attaches it to every line
  automatically. **It must be impossible to write a log line without it.**
- `order_id` is a second correlation key, added to the context as soon as
  the order service creates it, and propagated the same way
  (`X-Order-ID` header). Support queries arrive by order ID, not trace ID
  — both keys must be searchable.

### Clock sync

All hosts on NTP/chrony. Sync HTTP means timestamps mostly order
themselves; `trace_offset_ms` covers residual skew. Add a monitor that
alerts if any host drifts >250 ms.

## Structured logging

Every service emits newline-delimited JSON to **stdout** (12-factor; the
collector owns routing). Plain-text logs are retired.

### Required schema (every line, every service)

| Field | Type | Notes |
|---|---|---|
| `ts` | string | RFC3339 with ms precision, UTC. |
| `level` | string | `debug` / `info` / `warn` / `error`. |
| `service` | string | `gateway`, `order`, `payment`, `inventory`, `notification`. |
| `version` | string | Deployed SHA/tag — essential for "did the new deploy break it". |
| `env` | string | `prod` / `staging`. |
| `trace_id` | string | From propagation headers. |
| `trace_offset_ms` | number | `now - X-Request-Start`; orders events under skew. |
| `order_id` | string | Once known; absent in pre-creation gateway lines. |
| `event` | string | From the standard event catalog (below). Dot-namespaced, snake_case. |
| `msg` | string | Human-readable one-liner. |
| `latency_ms` | number | On `*_completed` / `*_failed` events. |
| `http` | object | `{method, path, status}` on request-boundary events. |
| `upstream` | object | `{service, status, latency_ms}` on outbound-call events — this is what pinpoints the failing hop. |
| `error` | object | `{type, code, message, stack}` — `type` = exception/class name, `code` = stable app code (e.g. `PAYMENT_DECLINED`, `INVENTORY_INSUFFICIENT`). |
| `customer_id` | string | Internal ID only — no email/name/PII. |

### Standard event catalog

Each service emits, at minimum:

- `http.request_received`, `http.request_completed` / `http.request_failed`
- `downstream.call_started`, `downstream.call_completed`, `downstream.call_failed`
  (with `upstream.service`, `upstream.status`, `upstream.latency_ms`)
- Domain events: `order.created`, `order.completed`, `order.failed`,
  `payment.authorized`, `payment.declined`, `payment.failed`,
  `inventory.reserved`, `inventory.insufficient`, `inventory.released`,
  `notification.sent`, `notification.failed`

One query — `trace_id = "…"` — then yields the whole story:

```json
{"ts":"2025-01-15T14:03:01.120Z","level":"info","service":"order","version":"a1b2c3","env":"prod","trace_id":"9f2e…","trace_offset_ms":45,"order_id":"ord_88123","event":"downstream.call_completed","msg":"payment authorize ok","upstream":{"service":"payment","status":200,"latency_ms":118},"latency_ms":119}
{"ts":"2025-01-15T14:03:01.410Z","level":"error","service":"inventory","version":"d4e5f6","env":"prod","trace_id":"9f2e…","trace_offset_ms":335,"order_id":"ord_88123","event":"inventory.insufficient","msg":"sku_77 below threshold","error":{"type":"InsufficientStock","code":"INVENTORY_INSUFFICIENT"},"latency_ms":96}
```

### Level policy (matters for alert precision)

- `error` — something is broken and may need human action (exception,
  upstream 5xx/timeout, unhandled state).
- `warn` — abnormal but expected business outcome (payment declined,
  insufficient inventory, retry scheduled). **A declined payment is
  `warn`, not `error`** — otherwise the error-rate alert is noise.
- `info` — request boundaries and domain events (the catalog above).
- `debug` — off in prod, on in staging; no sampling needed at 2k/hr.

## Aggregation & query

**Recommended default: Grafana Loki + Grafana**, single small node:

- Ship stdout → Fluent Bit (or promtail) DaemonSet/sidecar → Loki.
- Rationale: log volume is trivial (~2k orders/hr × ~8 events × 5 hops ≈
  80k lines/day order of magnitude — a few hundred MB/day even verbose).
  Loki indexes only labels (service, env, level), so it's cheap, and the
  on-call workflow is literally `{env="prod"} | json | trace_id="…"`.
- Acceptable alternative: a managed offering (CloudWatch/Datadog/
  Elastic Cloud) if nobody wants to run it — the schema and propagation
  work is identical, so choose by ops appetite, not features.
- Retention: 30 days hot for logs. No sampling — volume is small enough
  to keep everything.
- Saved Grafana view: "order trace" — paste `trace_id` or `order_id`,
  get all services' events sorted by `trace_offset_ms`. This replaces
  the hour of timestamp matching.

## Metrics & alerting

Logs answer "what happened to order X". Metrics answer "is the system
healthy". Cheap RED baseline per service — expose `/metrics`
(Prometheus) or derive from structured logs:

- **Rate / errors / duration** per service, per endpoint; plus
  downstream-call latency and error rate by `upstream.service`
  (hop-level blame on dashboards, not just in logs).
- **Business signals:** orders/min, payment decline rate, payment
  *failure* rate (infra, distinct from declines), inventory reservation
  failures, notification send failures, end-to-end order latency p50/p95/p99.

Alerts (start small, tune):

- End-to-end order success rate < threshold over 10 min.
- Any service's 5xx/error-log rate above baseline.
- Payment `error` (not `warn`) rate spike — money path.
- p99 end-to-end latency over SLO.
- Clock drift >250 ms on any host.
- Loki/collector down or log volume dropping to zero (silence is also a
  failure mode).

## Data hygiene & safety

- Never log: request bodies with PII, auth headers, cookies, full card
  numbers, payment tokens, customer email/name/address. `customer_id`
  (internal opaque ID) only. Payment data handling per PCI scope — log
  only gateway-provided last4/decline codes.
- Redaction middleware: blocklist of field names (`authorization`,
  `card`, `cvv`, `token`, `email`, `phone`) applied before emit.
- Async, non-blocking emission to stdout; logging must never add latency
  to the request path or take a service down if the collector is down.
- If notification (or anything) ever goes async/queued, propagation
  headers must move into the message payload — call this out in the
  service README so the trace doesn't dead-end.

## Rollout

**Phase 0 — foundations (days):** NTP everywhere; shared logging
middleware per language implementing the schema + propagation spec (one
library if the services share a stack; otherwise a short spec doc each
service implements — the surface is deliberately tiny).

**Phase 1 — correlation + structured logs (the actual fix):**
1. API gateway first: mint/propagate headers, emit JSON, set up
   Loki/Fluent Bit. Even alone this starts producing usable traces for
   the hops already instrumented.
2. order → payment → inventory → notification, in call order. Each
   deploy is independent and backward-compatible: services that haven't
   migrated simply produce gaps in the trace, not errors — incoming
   requests without headers get a minted `trace_id`, so partially
   instrumented states still correlate.
3. Dual-run brief: keep old plain-text lines alongside JSON for ~1 week,
   then remove.

**Phase 2 — visibility:** Grafana dashboards (per-service RED,
end-to-end funnel), the saved "order trace" query, alerts above, and a
one-page on-call runbook:

> Given order ID → query `order_id` in Grafana → sort by
> `trace_offset_ms` → find first `error`/`warn` → `upstream` block names
> the failing hop → that service's logs at that offset have the cause.

**Phase 3 — optional, only if needed:** turn the existing
`traceparent` propagation into real OpenTelemetry spans + Tempo for a
waterfall view. Cheap to adopt because headers already flow; probably
unnecessary at 5 sync services.

## Validation before calling it done

- Inject a canary order end-to-end; confirm one `trace_id` query returns
  all five services' events in order.
- Force a payment 500 and an inventory failure in staging; confirm the
  error appears at the right hop with `upstream` populated and the order
  shows `order.failed`.
- Restart the collector mid-traffic; confirm no service impact and no
  lost log gap beyond the outage window.
- Spot-check 10 prod traces for PII/redaction leaks.

## Success criteria

- Reconstruct any single order's path across all five services in
  < 2 minutes with one query (vs. ~1 hour today).
- Every log line in prod carries `trace_id`, `service`, `level`, `ts`,
  `event`; zero plain-text lines after Phase 1.
- Error rate alerts fire on real breakage only (declined payments etc.
  classified `warn`, not `error`).
- Post-incident write-ups cite `trace_id`s, not timestamp ranges.

## Risks / watch-outs

- **Header stripping** at the gateway or a proxy — verify inbound
  `X-Request-ID` survives, else minting still works but upstream traces
  split.
- **Partial migration confusion** — document that missing hops in a
  trace mean "not yet instrumented", not "didn't happen".
- **PII leakage during migration** — the redaction layer ships in Phase 1
  middleware, not later.
- **Future async hop** — propagation must follow the work onto the queue;
  called out in Phase 1 spec.
