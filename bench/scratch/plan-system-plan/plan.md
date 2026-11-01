# Plan — make the agent pipeline faster

Source doc: `system.md` (same directory). Mode: `system`. Stance:
cut-don't-approve — "works but slow" is a defect until proven
essential, and "fast enough" is a number, not a vibe.

## S0 — the ask, restated

Users complain the single-agent support pipeline "takes forever."
Done = user-perceived latency brought under a named SLO (target:
p95 end-to-end ≤ 10 s and time-to-first-token ≤ 1.5 s at production
peak — `assumed` placeholders pending S7.1), with per-stage
measurement proving which change bought what, and answer quality
held at today's level.

## S1+S2 — verified premises (claim → verdict → evidence)

| # | Claim | Verdict | Evidence / grade |
|---|---|---|---|
| 1 | One agent, one loop (understand→plan→retrieve→reason→act→observe) | CONFIRMED as stated | `system.md:3-4` — traced to doc; runtime shape unmeasured |
| 2 | Single large model for all phases incl. intent classification | CONFIRMED as stated | `system.md:6-7` — reasoned: pays large-model latency for small-model work (corpus: multi-model strategy) |
| 3 | Up to 5 docs retrieved, then up to 3 tools called **sequentially** per iteration | CONFIRMED as stated | `system.md:8-9` — reasoned: serial tool latency sums; independence unknown → S7.3 |
| 4 | Full conversation + all retrieved docs re-injected every turn | CONFIRMED as stated | `system.md:10-11` — reasoned: input tokens grow per iteration; TTFT degrades across the loop. Prime accidental-complexity suspect |
| 5 | Complete prompt+response logged to CloudWatch every turn | CONFIRMED as stated | `system.md:12` — sync-vs-async on hot path unknown → S7.2; full-fidelity always-on is cost-prohibitive per corpus |
| 6 | Tools: search, get_user, create_ticket, send_email, run_query | CONFIRMED as stated | `system.md:13` — read/write split: search/get_user/run_query are reads; create_ticket/send_email are side-effecting writes (never cacheable) |
| 7 | Loop capped at 15 iterations | CONFIRMED as stated | `system.md:14` — bounded (good), but 15 > canon's ~3–5+budget ceiling; worst case = 15 × (retrieve + 3 serial tools + growing prompt) |
| 8 | One API gateway; no caching anywhere | CONFIRMED as stated | `system.md:15` — every repeat query pays full loop |
| 9 | "It works correctly — customers get good answers" | ASSUMED | `system.md:16` — claimed, unverified; no eval harness named → S7.5. Quality is a guardrail, not a given |
| 10 | "Slow… we don't have numbers" | CONFIRMED (by admission) | `system.md:17` — **no latency data exists; nothing can be attributed yet** |
| 11 | Must stay on AWS; cost secondary | CONFIRMED as stated | `system.md:19` — scope fence input |

## Findings reshaping scope

- **F1 — Measurement is the precondition, not a slice among
  slices.** With zero numbers, every "X is slow" claim above is
  `reasoned`, not `executed`. Corpus rule: *no profiler →
  instrument*; per-stage traces/token counts ARE the profiler for
  agent systems. Slice 0 gates everything.
- **F2 — The growing prompt is the structural suspect.** Re-injecting
  full history + all docs every turn makes cost/latency
  superlinear in iteration count and makes turn 12 far slower than
  turn 1 — consistent with "takes forever" on hard queries.
- **F3 — Read/write tool split enables safe caching.** Reads
  (search/get_user/run_query) are cacheable; writes
  (create_ticket/send_email) are never served from cache and never
  parallelized speculatively (graduated autonomy).
- **F4 — "Good answers" is unverified.** All speed slices gate on a
  quality eval that must be built; otherwise we'd be optimizing a
  number against an unmeasured guardrail.
- **F5 — Essential vs accidental split.** Essential (contain):
  the understand→reason→act loop itself, tool schemas, answer
  quality. Accidental (delete/shrink): re-injecting all history+docs
  per turn, serial independent tool calls, large-model-for-all-
  phases, synchronous full-fidelity logging, flat 15-iteration cap.
  None of the suspected slowness looks essential — but that verdict
  is `reasoned`, and Slice 0 exists to prove or refute it.

## S5 — options

**Chosen — Option A: instrument → delete accidental complexity on
the existing loop, staged by measured attribution.** Keep the
single-agent architecture; fix what's measurably slow in order.
Serves: fastest time-to-relief, lowest risk to answer quality.
Costs: architecture stays monolithic (a real tradeoff, declared —
revisit per Option B).

**Rejected for now — Option B: re-architect to supervisor +
specialized agents** (corpus fix for the monolithic-agent
anti-pattern). Rejected because: unmeasured — we cannot say the
loop shape, not its contents, is the bottleneck; most suspected
slowness (context bloat, serial I/O, one-model-for-all) *ports into
a multi-agent design unchanged* if not deleted first; highest risk
to the "good answers" property. **Trigger to revisit:** Slice-0 data
shows a single loop cannot meet SLO after Slices 1–4 land.

**Rejected as sole plan — Option C: cache fast-path only** (semantic
response cache + small-model triage in front, loop untouched).
Helps repeat queries only; first-ask latency — the likely complaint
driver — unchanged. Retained as Slice 5.

**Rejected — Option D: bigger/faster model or more provisioned
concurrency.** Pays money to keep accidental complexity; treats
latency as essential without proof.

## S6 — slices (each independently verifiable; all emit the Slice-0
trace schema and ship behind a config flag for honest revert)

- **Slice 0 — Instrument + baseline + SLO.** Structured per-stage
  tracing (understand/plan/retrieve/reason/tool-call/observe):
  per-turn wall time, input/output token counts, retrieval latency,
  per-tool latency, iteration count; correlation ID per request.
  Publish baseline p50/p95/p99 by stage; get SLO ratified (S7.1).
  **Done-evidence:** dashboard shows per-stage percentiles over ≥1
  week of production traffic; baseline report names top-3
  contributors by measured share. *Serves: operability,
  diagnosability. Costs: build time before any speedup ships.*
- **Slice 1 — Logging off the hot path.** Async/batched emit
  (queue → CloudWatch, e.g. via Kinesis Firehose), full-fidelity
  bodies for a sample + structured metadata for all; each signal
  names the failure it catches.
  **Done-evidence:** measured per-turn latency delta vs baseline;
  sampled runs fully reconstructable; signal→failure map written.
  *Serves: latency, cost. Costs: sampled (not total) fidelity —
  accepted per corpus sampling rule.*
- **Slice 2 — Parallel independent tool calls.** Execute
  non-dependent calls in one turn concurrently; writes serialize.
  **Done-evidence:** turns with ≥2 independent reads show wall time
  ≈ max(call latencies), not sum; quality eval green.
  *Serves: latency. Costs: rate-limit/shared-state risk → S7.3.*
- **Slice 3 — Context slimming + prompt caching.** Stop re-injecting
  full history + all docs: carry a compact per-iteration state
  (goal, facts, open questions, cited doc IDs); dedupe retrieved
  docs across turns; static prompt prefix cached (Bedrock prompt
  caching where supported — S7.4).
  **Done-evidence:** input tokens/turn ≈ flat across iterations
  (measured); TTFT p95 improves vs baseline; quality eval green.
  *Serves: latency, cost. Costs: prompt-engineering effort +
  regression risk — the highest-risk slice, flagged accordingly.*
- **Slice 4 — Multi-model routing.** Small model for intent
  classification/routing/observation-parsing; large model retained
  for reasoning + final answer. Confidence threshold falls back to
  large.
  **Done-evidence:** per-phase model map in config; classification
  accuracy ≥ baseline on a labeled set; classified-turn latency
  down vs baseline. *Serves: latency, cost. Costs: a second model
  to operate; misrouting risk → fallback + sampled audit.*
- **Slice 5 — Retrieval + response caching.** Cache doc-sets per
  session/query hash; semantic response cache for repeat questions;
  TTL + provenance + invalidation on writes; write-tool turns
  bypass cache entirely.
  **Done-evidence:** hit-rate metric live; repeat-question p95 at
  cache speed; staleness policy written; zero cached responses on
  turns containing create_ticket/send_email.
  *Serves: latency, cost. Costs: staleness — bounded by TTL +
  invalidation; correctness risk on writes excluded by design.*
- **Slice 6 — Loop budget + streaming.** Replace flat 15-iteration
  cap with ~5 iterations + wall-clock/token budget; on budget
  exhaustion, summarize-and-answer or escalate (never hang).
  Stream tokens to the user (S7.6 gateway permitting).
  **Done-evidence:** p99 bounded by the budget in load test; TTFT ≤
  SLO; escalation path exercised in test; quality eval green on
  truncated-run fixtures. *Serves: tail latency, perceived latency.
  Costs: hard queries may get partial answers — mitigated by
  explicit escalation, not silent truncation.*

**Integration points:** one trace schema + correlation ID (S0) is
the attribution rail every slice reports against; the quality eval
harness (S7.5) gates Slices 2–6; each change one-at-a-time per the
measurement loop, revert honestly on no-gain.

## Scope fence

**In:** the agent loop's internals — context construction, model
routing, tool execution, retrieval caching, logging path, loop
budget, response streaming. **Out:** leaving AWS (constraint);
replacing CloudWatch/vector-store/gateway vendors; a multi-agent
re-architecture (deferred per Option B, named trigger); model
fine-tuning; UI changes beyond enabling streamed output.

## S7 — unknowns (owner + question)

1. **SLO** — owner: product/support lead. What p95 e2e + TTFT is
   "not forever"? Placeholder 10 s / 1.5 s is `assumed` until
   ratified.
2. **Logging path** — owner: infra. Does the CloudWatch put block
   the turn (sync) or not? Decides Slice-1 expected gain.
3. **Tool independence** — owner: tools eng. Can
   search/get_user/run_query run concurrently — shared rate
   limits, per-user locks, ordering dependencies?
4. **Model + hosting** — owner: infra. Which model(s), Bedrock or
   external? Does it support prompt caching? "Must stay on AWS"
   suggests Bedrock; unverified.
5. **Quality eval** — owner: eng + support lead. Is there a
   regression set of real Q→A pairs? If not, building one (~100
   labeled exchanges) is a prerequisite folded into Slice 0.
6. **Gateway streaming** — owner: infra. Can the API gateway stream
   responses (SSE/response streaming), or is TTFT bounded by full
   completion?
7. **Traffic shape + doc sizes** — owner: data. Peak RPS, average
   retrieved-doc token size — drives the context math in Slice 3.

## Risks + rollback

- Context slimming degrades answers → flag-gated, eval-gated;
  rollback = restore full re-injection (one flag).
- Parallel calls hit rate limits → per-tool concurrency declared in
  tool registry; rollback = sequential fallback flag.
- Small-model misrouting → confidence threshold → large-model
  fallback; sampled audit of routed decisions.
- Cache staleness → TTL + provenance + write-invalidation; writes
  never cached.
- Iteration budget truncates hard queries → explicit
  escalate/partial-answer path, monitored as a metric, not silent.

## S8 — what we cut

- **Cut: wholesale multi-agent re-architecture** — unjustified
  before measurement; named trigger retained (Option B).
- **Cut: full-fidelity prompt+response logging on every turn** —
  cost-prohibitive and hot-path-suspect; replaced by sampled
  fidelity + always-on structured metadata.
- **Cut: the flat 15-iteration cap** — replaced by iteration +
  wall-clock/token budget with escalation, per the canon ceiling.
- **Cut: "throw a bigger model at it"** — pays to preserve
  accidental complexity.
- **Cut: micro-optimizations** (prompt-wording tweaks, parameter
  tuning) — constant-factor noise before the large constants are
  measured.
- **Cut: new infra/vendor evaluation** — existing retrieval,
  gateway, and CloudWatch stay; we wrap, not replace.

## S9 — honest ceiling

No latency numbers exist, so no bottleneck attribution in this plan
is measured — the ranked suspects (context growth, serial tools,
single large model, sync logging) are `reasoned` from the
architecture description, and Slice 0 exists because the ranking
could be wrong. "It works correctly" is an unverified claim with no
eval harness behind it. Whether the model runs on Bedrock, whether
the gateway can stream, and what SLO the business actually needs
are owned unknowns, not decisions — if S7.4/S7.6 come back
unfavorable, Slices 3 and 6 need replanning. AWS service-specific
capabilities (prompt-caching support per model, gateway streaming
modes) exceeded the corpus boundary — flagged to `gaps.md`;
validated per-service docs needed at execution time.
