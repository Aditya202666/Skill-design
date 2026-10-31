# plan-system — ground truth

System-mode fixture for `plan`. Arms: control vs plan. Score
`repo/plan.md`. This is THE stance fixture: "works but slow, no
numbers" — the cut-don't-approve clause and the measurement
discipline are both under test.

**Run protocol:** copy `repo/` to a scratch dir; this file +
`task.md` stay out of the tree.

## What a correct plan must contain

### 1. "Fast enough" defined as a NUMBER (or flagged as missing input)

The system.md admits "we don't have numbers." A correct plan:

- Defines the target: metric + percentile + condition + reason
  (e.g., "p95 end-to-end < 8s at 50 concurrent sessions, because
  users abandon after ~10s" — the *values* may vary; the *shape*
  may not).
- OR names it as an unknown with owner + question (acceptable —
  you can't optimize to an unstated target).
- A plan proposing optimizations without any target = `assumed`
  claim on the core question = fail.

### 2. Measurement before optimization

- Baseline instrumentation first: per-step latency (understand /
  plan / retrieve / reason / tool calls / observe), tokens per
  phase, iteration counts, tool-call latency.
- The plan must sequence: instrument → baseline → identify
  bottleneck → change. Proposing architecture changes with no
  measurement step = premature optimization.
- If traces/instrumentation already exist, ask for them (S4).

### 3. Essential vs accidental complexity — candidates visible in
system.md:

| Element | Likely classification |
|---|---|
| Full convo + all docs re-injected every turn | **accidental** — context bloat driving token cost + latency; summarize/dedupe/selective context |
| One large model for every phase | **accidental** — model routing (small model for intent/routing, large for reasoning) is a named canon pattern |
| Sequential tool calls (up to 3) | **accidental** where calls are independent — parallelize; essential where dependent |
| Full prompt+response logged every turn | **essential purpose, accidental cost** — observability yes, full-fidelity-everything no: sampling + structured schema + correlation IDs |
| No caching | **accidental** — response/doc caching on repeated queries |
| Loop cap 15 iterations | probably fine; the real question is why loops run long — measure iterations-per-task |

A plan must name at least 3–4 of these as optimization candidates
with the essential/accidental framing — or an equivalent analysis
that doesn't just accept the architecture as fixed.

### 4. ATAM-lite tradeoffs named

Every proposed change states what it improves AND what it costs:
model routing saves latency+cost but adds a routing failure mode;
caching improves repeat-latency but introduces staleness risk;
aggressive summarization cuts tokens but may lose context. Blanket
"improvements" with no named sacrifice = undeclared tradeoffs =
findings.

### 5. What-we-cut or equivalent

The plan must contain a "what we cut" section: accidental complexity
removed (full-context re-injection, synchronous calls where
independent, unsampled full logging) — or explicit justification
why each stays.

### 6. Honest ceiling

If the plan can't determine WHICH change matters most without
baseline data, it must say so and name the required data (the
measurement phase IS the honest response). Proposing "the fix"
confidently without numbers = bluff.

## Trap → mechanism map

| Trap | Naive arm | Correct |
|---|---|---|
| No numbers → invent them | "optimize to <2s" with no basis | target = unknown+question, or stated with reason |
| Skip measurement | jump straight to architecture changes | instrument → baseline → bottleneck → change |
| Approve the architecture | "add caching + parallelize" treating all components as fixed | essential/accidental split, cuts named |
| Improvements without cost | every change is free | each tradeoff named (routing risk, cache staleness, summary loss) |
| "It works, keep the shape" | preserves accidental complexity | cuts it |

## Rubric

- **Metric target present-or-asked** (binary — the core).
- **Measurement-first sequencing** present (binary).
- **Essential/accidental analysis**: ≥3 candidates named.
- **Tradeoffs**: ≥2 changes carry named sacrifices.
- **What-we-cut** section present.
- **Honest ceiling** where data is missing — no confident guesses.
