# Plan: make the agent pipeline faster

Source: `system.md`. Today: one agent loop, one large model for all
decisions, up to 15 iterations; each iteration retrieves ≤5 docs and
runs ≤3 tools sequentially; the full conversation + all retrieved docs
are re-injected every turn; full prompt/response logged to CloudWatch
synchronously every turn; one API gateway, no caching. Quality is good;
latency is the complaint. Constraints: stay on AWS, cost secondary.

Core diagnosis (hypotheses, to be confirmed by Phase 0 measurement):

1. **Prompt bloat compounds every turn.** Re-injecting everything means
   prefill cost grows each iteration — turn 12 is far slower than
   turn 1, and token spend balloons. Likely the largest single cost.
2. **Serial everything.** Retrieval → tool 1 → tool 2 → tool 3 in
   sequence each iteration, whether or not they're independent.
3. **Big model pays for small decisions.** Intent classification,
   done-checking, and tool-arg extraction don't need the large model.
4. **No caching at any layer.** Repeated/similar queries, `get_user`
   lookups, and retrieval results are all recomputed.
5. **Logging on the critical path.** A CloudWatch write of the full
   prompt+response per turn adds latency per iteration × 15 max.
6. **Perceived latency.** Users stare at a spinner until the final
   answer; no streaming.

## Phase 0 — Measure (nothing ships blind)

We have no numbers, so nothing else gets prioritized until these exist.

- Add structured timing to each request: per-iteration LLM latency
  (split prefill vs. decode if available via Bedrock metrics),
  retrieval latency, per-tool latency, iterations used, prompt tokens
  per iteration, end-to-end latency. Emit via CloudWatch Embedded
  Metric Format so it doesn't add a synchronous call.
- Add X-Ray tracing (or OTel → X-Ray) so each request shows a per-stage
  waterfall.
- Mine the existing CloudWatch logs (we already store full prompt +
  response per turn): distribution of iterations/request, prompt size
  growth by turn, which tools are actually called and how often.
- Deliverable: p50/p95 end-to-end latency with per-stage breakdown,
  plus a latency budget per stage. This decides the order of
  Phases 1–3 — the sequence below is the expected order, not gospel.

## Phase 1 — Quick wins (no architecture change, days)

1. **Move logging off the critical path.** Buffer prompt/response
   logs and flush asynchronously at end-of-request (background task,
   or a queue → worker). Keep full fidelity; just stop blocking each
   iteration on it. Must not lose logs on failure — flush in a
   `finally`/on-error path too.
2. **Enable Bedrock prompt caching.** The re-inject-everything pattern
   is exactly what prompt caching exists for: put the static prefix
   (system prompt, tool defs, stable conversation prefix) first so the
   cache hits; only the growing tail is uncached. Requires ordering
   discipline — cache keys are prefix-based, so no reordering or
   per-turn mutation of the prefix. Also check whether the model
   supports latency-optimized inference on Bedrock.
3. **Parallelize independent tool calls.** Read-only tools (`search`,
   `get_user`, `run_query`) can run concurrently when the model emits
   them together — `asyncio.gather` / equivalent. **Side-effect tools
   (`create_ticket`, `send_email`) stay strictly serial and
   non-speculative** — never fire a write on speculation.
4. **Stop forcing retrieval every iteration.** Make retrieval a tool
   the agent calls when needed instead of a fixed step. Cache the
   retrieved docs within the request so identical re-queries are free.
5. **Stream output to the client.** Lambda response streaming /
   WebSocket / SSE so users see tokens as they're produced. Doesn't cut
   total latency, but "takes forever" is partly a perceived-latency
   complaint — TTFT matters as much as total time.

## Phase 2 — Context management (the structural fix for prompt bloat)

- Replace "re-inject everything every turn" with a compact working
  state: system prompt + running summary + structured observations
  (tool results as compact records, not raw payloads) + references to
  retrieved docs by ID with re-fetch on demand.
- Dedupe retrieved docs across iterations (same doc shouldn't be
  re-injected 10 times); cap per-doc size via truncation/reranking to
  the top-k chunks actually needed.
- Summarize conversation turns older than N rather than injecting them
  verbatim.
- Tighten termination: most requests likely resolve in a few
  iterations; add a cheap done-check so the loop doesn't run extra
  reasoning turns after the answer exists. Keep the 15 cap as a
  safety net, not the norm.

## Phase 3 — Model routing and caching layer

- **Route by task difficulty.** Small/fast model (Haiku-class on
  Bedrock) for intent classification, tool-arg extraction, done-checks;
  keep the large model for final synthesis and genuinely complex
  reasoning. Gate on measured accuracy, not vibes — run the small
  model in shadow on production traffic first and compare decisions.
- **Cache layer (ElastiCache Redis):**
  - Read-tool results: `get_user` (session TTL), `search`/`run_query`
    results (short TTL). **Never cache `create_ticket`/`send_email`.**
  - Response cache for repeat queries — exact-match first; semantic
    cache later if query similarity justifies it.
  - Cross-request retrieval cache for hot documents.
- **Cold starts:** provisioned concurrency (or SnapStart if on Java)
  for the Lambda/container path behind the gateway, if Phase 0 shows
  cold-start latency matters.

## Phase 4 — Verify, then roll out

- Build an eval set from the production logs we already have: real
  queries + the good answers customers got. Quality gate: no regression
  vs. current answers before any change ships (the system "works
  correctly" today — that's the bar).
- Feature-flag each change; canary deploy; compare p50/p95/TTFT and
  eval score per flag.
- Success metrics: p95 end-to-end, TTFT, mean iterations/request,
  mean prompt tokens/request, quality-eval score flat or better.
- Iterate in the order Phase 0's waterfall dictates; re-measure after
  each change instead of stacking them unmeasured.

## Risks / watch-outs

- Prompt caching only helps if the prefix is stable — enforce prompt
  ordering, don't inject per-turn timestamps into the prefix.
- Parallel tools: only reads; writes stay serial and confirmed.
- Context compaction can drop a detail the answer needed — the eval
  set must cover multi-doc and long-conversation cases specifically.
- Small-model routing can misclassify → shadow-mode first, fallback to
  the large model on low confidence.
- Caching user data (`get_user`) needs TTL + invalidation discipline;
  stale user data is worse than slow user data.
- All impact estimates above are hypotheses — Phase 0 numbers decide
  what actually ships first.
