---
topic: system-design/fundamentals
sources: [ATAM CMU/SEI-98-005, Brooks No Silver Bullet, Knuth/ESR measure-before-optimizing, Google SRE workbook concepts, OXN observability experiments (arXiv 2403.00633/2503.08552), AWS enterprise-agent architecture blog, ICSE 2026 agent dimensions, arXiv 2512.09458 agent architectures, Harvard CS2680 agent slides, Idyllic Labs Elements of Agentic System Design]
last-verified: 2026-11-16
coverage: [ATAM-lite 5 steps + tradeoff-point rule (undeclared sacrifice = defect), essential/accidental complexity + YAGNI nuance + deep modules, measurement discipline (fast-enough number = metric+percentile+condition+reason, the loop, honest revert, latency-vs-throughput, no-profiler->instrument), observability (structured-first, retention/sampling/correlation-ID decisions, log placement rule, signal->failure mapping, ask-before-incident), agent canon (AWS 5 layers, ICSE 5 dimensions, memory provenance, 8 named failure modes, AWS patterns graduated-autonomy/fail-safe-defaults/multi-model/structured-tools + anti-patterns monolithic/unbounded-loops/trust-later), cut-don't-approve checklist (what-we-cut required), research shelf]
boundary: does not cover domain-specific infra detail (specific cloud services, DB internals, network topology) — those need targeted researcher-mode research; performance/behavior claims without measurement stay assumed; cut-don't-approve stance applies hardest here
---

# System design — reference for `plan` mode `system`

Load this when the ask is architecture: agent systems, coding systems,
pipelines, services — anything with components, data flow, and
operational concerns (logs, efficiency, placement). The stance here
is **cut-don't-approve**: don't certify "works but slow"; name what's
essential vs accidental; if you can't improve it, say what research
you need.

Sources: ATAM (CMU/SEI-98-005), Brooks "No Silver Bullet", Knuth/
ESR measurement canon, Google SRE workbook concepts, OXN observability
experiments, AWS enterprise-agent reference architecture, ICSE 2026
agent-architecture dimensions, arXiv agent-memory research, Idyllic
Labs agentic design.

## 1. The tradeoff method — ATAM-lite

Real architectures trade quality attributes against each other:
performance ↔ modifiability ↔ security ↔ cost ↔ operability.
Improving one usually worsens another. The method:

1. **Elicit scenarios + requirements** — what must the system do,
   under what load/constraints, with what SLOs?
2. **Propose candidate architectures** — at least two real options.
3. **Evaluate each quality attribute in isolation** — performance
   pass, operability pass, cost pass — before judging the whole.
4. **Find tradeoff points** — elements that affect multiple
   attributes. Every tradeoff gets named: what it serves, what it
   costs, why the balance is right.
5. **Refine or change requirements** — sometimes the requirement is
   the defect.

**The portable rule**: every design element lists which attributes it
serves and which it sacrifices. An undeclared sacrifice is not a
tradeoff — it's an unexamined defect. "Works but slow" is acceptable
ONLY when slowness is proven *essential* complexity, named as such,
with cheaper alternatives rejected in writing.

## 2. Essential vs accidental complexity — the cutting instrument

Brooks's split is the scalpel:

- **Essential** = irreducible domain complexity — the rules, states,
  interactions the problem actually requires. Cannot be removed;
  only *contained* (isolated behind a thin interface, made legible).
- **Accidental** = everything we added: speculative generality,
  scaffolding for imagined futures, glue, ceremony, premature
  abstraction. Hunt and delete.

Rules:

- **Name the essential complexity first** — the real work; everything
  else is overhead to minimize.
- **Delete accidental aggressively** — the canonical case: a config
  DSL + plugin loader wrapped around a matching engine, built for
  "customer-defined rules" that didn't exist. Deleted → three named
  functions behind one interface; line count barely changed,
  complexity collapsed.
- **Never "simplify" by dropping essential cases** — that's hiding
  complexity; it resurfaces as bugs.
- **YAGNI nuance** (Fowler): YAGNI applies to *capabilities built for
  presumptive futures*, not to refactoring/enabling work — and it only
  works on malleable code. Don't invoke YAGNI to skip the cleanup that
  makes YAGNI safe.
- **Deep modules** (Ousterhout): a simple interface hiding real work
  beats a shallow framework of intertwined pieces.

## 3. Efficiency — the measurement discipline

"Increase efficiency" without measurement is guessing.

- **Measure before optimize** — the bottleneck is almost never where
  you guess. Profile first; flame graphs: widest boxes, not deepest
  stacks.
- **"Fast enough" is a number**: metric + percentile (p95/p99 —
  averages lie; the tail is what users feel) + condition (peak
  traffic, production-shaped data) + reason (SLO, upstream timeout
  headroom). No number → the claim is `assumed`, not verified.
- **The loop**: goal → baseline → profile → arithmetic decides what's
  worth attacking → **one change at a time** (two changes can't be
  attributed) → re-measure → **honest revert if no improvement**.
  "An optimisation that did not help is not neutral: it is complexity
  added for nothing, maintained for years by people who assume it was
  necessary."
- **Algorithmic wins beat micro-tuning** — a better complexity class
  outruns constant-factor cleverness.
- **Latency ≠ throughput** — improving one can worsen the other; name
  which you're buying.
- **Knuth, both directions**: premature optimization of what doesn't
  matter costs clarity; but "it works, it's just slow" is no defense
  when the slowness traces to accidental complexity — that's a defect
  to cut, not a tradeoff to accept.
- **No profiler? Instrument.** For agent systems the profiler is
  traces/token counts/step counts per stage. Before "make it faster"
  is plannable, "how would we know it's slow" must be answerable.

## 4. Observability — where logs go and why

- **Structured first**: JSON/key-value events with consistent schemas.
  Unstructured text is human-readable but machine-intractable. Layers:
  emitters → shippers (enrich: host/env/version) → aggregators →
  dashboards.
- **Three design decisions**: retention (cost + compliance) ·
  sampling (full-fidelity for a fraction + summary stats for all —
  logging everything at full fidelity is cost-prohibitive) ·
  **correlation IDs** (every event in a request's path shares the ID;
  without it cross-service correlation is manual archaeology).
- **Log placement rule**: logs go where the *decision* happened and
  where *state changed* — boundary crossings (tool calls, model
  calls, retrieval hits, writes, approvals). Interior computation
  doesn't get logged. For agent systems: every action records inputs,
  outputs, and the references it depended on.
- **Signal → failure mapping**: for every proposed log/metric/alert,
  name the failure it would catch. A signal that catches nothing is
  cost without coverage. (OXN observability experiments: design
  decisions verified by fault injection — inject, check detection,
  measure cost. Portable version: the mapping above.)
- **"How would we know it's wrong" is asked BEFORE the incident** —
  observability is designed, not hoped for.

## 5. Agent systems — the emerging canon

When the system is an agent or coding system:

**AWS enterprise-agent reference — 5 layers:**
1. **Entry/gateway** — identity, policy, auth; every request scoped.
2. **Runtime loop** — Understand → Plan → Retrieve → Reason →
   Act+Observe, cycling until goal or human handoff.
3. **Knowledge & state** — 4 tiers: enterprise search · vector index
   (RAG) · short-term memory (session buffer) · long-term memory
   (preferences/facts, cross-session).
4. **Platform services** — model gateway (route per phase: small
   models for classification/routing, large for reasoning) · tool
   registry (every tool: OpenAPI schema, permissions, side effects,
   version) · secrets/IAM · event bus (lifecycle events async).
5. **Trust & control** — runs ACROSS all layers, not bolted on:
   policy gates, approval workflows, guardrails, confidence scoring,
   human checkpoints, audit trail.

**Five architectural dimensions** (ICSE 2026 — "we must architect the
behavior space"): control (who decides next) · knowledge (memory
organization + write/access policy) · **responsibility** (who bears
consequences — models select actions, organizations bear them;
oversight/logging/intervention placement is architectural) ·
constraint (permitted behaviors — tool registries, sandboxing,
permissioned execution) · evolution (how the system changes).

**Memory rules**: every memory item carries provenance — source ID,
content hash, timestamp, retrieval policy/version; plans cite the
memory elements they depend on (replayable audit). Freshness windows
per source; staleness triggers re-index or review.

**Named agent failure modes** (design against each):
retrieval miss · context pollution · memory hallucination (inference
stored as fact) · staleness · **isolation failure (memory crosses a
user boundary — security bug)** · overgeneralization · persistent
prompt injection (untrusted content returns as instructions) ·
unbounded growth.

**AWS patterns/anti-patterns** (from production engagements):
- Patterns: **graduated autonomy** (start read-only, widen writes as
  trust is earned) · **fail-safe defaults** (ambiguous → clarify or
  escalate, never guess) · **multi-model strategy** · **structured
  tool interfaces** (explicit schemas so Observe can check output
  against what was promised).
- Anti-patterns: **monolithic agent** (split into specialized agents +
  supervisor) · **unbounded loops** (hard ceiling: ~3–5 iterations +
  token budget; past that summarize + escalate) · **trust-later
  architecture** (governance/observability are day-one primitives —
  bolting them on later costs more and defects more).

## 6. Cut-don't-approve — the mode's stance, operationalized

The deliverable MUST include:

- **What-we-cut section** — scope removed, with reason. Required,
  not optional. If nothing was cut, say why nothing needed cutting.
- **Essential/accidental split** — name which parts of the proposed/
  existing design are essential (contain them) vs accidental (delete
  them).
- **Named sacrifices** — every kept element: attributes served +
  attributes cost.
- **Honest ceiling** — if the design can't be improved with current
  knowledge: say so + name the research/data needed ("need profiling
  data for X", "need upstream timeout budget", "need to know if
  requirement Y is real"). "I don't know how" is a first-class
  output — never papered over.

## 7. Research shelf — consult before claiming knowledge

- ATAM: CMU/SEI-98-005 (tradeoff method)
- Brooks, "No Silver Bullet" (essential vs accidental)
- Kleppmann, *Designing Data-Intensive Applications* (replication,
  partitioning, consistency, streams)
- Google SRE Workbook (observability, alerting on symptoms not
  causes, error budgets)
- Ousterhout, *A Philosophy of Software Design* (deep modules, define
  errors out of existence)
- AWS enterprise-agent architecture post (5 layers, patterns,
  anti-patterns)
- ICSE 2026 "What Do We Architect When We Architect LLM Agent
  Systems" (5 dimensions)
- arXiv 2512.09458 agent architectures (memory/provenance), Harvard
  CS2680 agent-design slides (failure modes), Idyllic Labs "Elements
  of Agentic System Design" (context limits)
- OXN / observability-experiments papers (fault-injection eval of
  instrumentation)

When the ask exceeds this shelf: the research-gate fires — name what's
missing and ask for it (data, access, domain expertise, more research).
