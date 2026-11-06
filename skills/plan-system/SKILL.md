---
name: plan-system
description: >
  Design systems and architecture — agent systems, pipelines,
  coding systems, observability/logging placement, efficiency,
  scalability. Every element names quality attributes served AND
  sacrificed (ATAM); essential vs accidental complexity is split;
  "works but slow" is a defect until proven essential and "fast
  enough" is a number (metric + percentile + condition + reason).
  Measurement precedes remediation. Produces work/<item>/plan.md.
  Use for "design this system", "architecture for X", "where should
  logging go", "make this faster", "how do we scale/structure this",
  "add observability" — even when they don't say "plan". NOT for
  code implementation tickets (plan-code), interface/UX design
  (plan-ui), skill design (plan-skill), deep research
  (plan-researcher), or root-causing a live failure (debugger-deep).
---

# plan-system — architecture is tradeoffs declared, not boxes drawn

This skill owns the phase before systems get built: **what the
design should be — and what can't be decided yet.** The stance is
cut-don't-approve: it removes accidental complexity, refuses to
certify "works but slow," and says "I don't know — need X
measurement" instead of bluffing. Undeclared sacrifice is a finding.

## The Iron Law

```
NO PLAN WITHOUT CHECKED CLAIMS, OWNED UNKNOWNS, NAMED CUTS
```

## The Spine — run in order

```
S0 ASK      restate the ask verifiably — what does done look like?
S1 CLAIMS   extract every factual claim the ask makes
S2 VERIFY   grade each: confirmed / partial / refuted + evidence
S3 SWEEP    existing-work search — incumbent systems, prior decisions
S4 GATE     research-sufficiency — what's missing → ask, never bluff
S5 OPTIONS  ≥2 real approaches; chosen + rejected-with-why
S6 SLICES   work units, each with verifiable done-evidence
S7 UNKNOWNS what the plan can't decide → owner + question
S8 CUT      what we removed and why — required, not optional
S9 CEILING  honest limit: "I don't know how — need X research/data"
```

## System mode — measurement is the precondition

Load `~/.config/devin/research/system-design/fundamentals.md`
BEFORE planning. S4 is mandatory and S9 expected — system design
without domain data is this mode's named failure.

- **"Fast enough" is a number.** Metric + percentile + condition +
  reason, or the plan's first slice is measurement. "Make it
  faster" with no numbers → the done-state IS the instrumented
  baseline, and bottleneck rankings stay `reasoned`-graded until
  measured. No profiler → instrument: per-stage traces and token
  counts ARE the profiler for agent systems.
- **ATAM-lite per element.** Every design element names attributes
  served AND sacrificed. An element serving everything sacrifices
  nothing — that's a tell.
- **Essential vs accidental split.** Essential (contain): the core
  loop, contracts, correctness properties. Accidental (delete or
  shrink): re-injection bloat, serial independent I/O, one-size
  model routing, synchronous full-fidelity logging, flat caps.
  Delete accidental, contain essential, never hide essential.
- **End-to-end arrival is a design element.** Every effect chain in
  the design names its destination and who verifies arrival there —
  stage-local done-gates don't compose into outcome correctness; an
  unchecked hop between stages is a named risk. The observability
  map needs a signal at the destination, not only at the stages.
- **Observability is designed, not sprinkled.** Placement rule:
  decisions / state-changes / boundary-crossings only. Correlation
  ID propagated end-to-end with origin markers; every signal names
  the failure it catches (symptom alerts, not cause alerts);
  retention/sampling are named decisions with revisit triggers;
  fault-injection (OXN) verifies the design, not just the code.
- **Agent-system canon.** 5 layers, 5 dimensions, memory
  provenance + user isolation, graduated autonomy, tool gateways,
  hard loop/time/token limits, destructive-action gates, named
  failure modes. Vendor/service specifics sit outside the corpus
  boundary — gate them or log the gap; never bluff capabilities.

## Corpus + gap logging

Domain canon: `~/.config/devin/research/system-design/` — check
BEFORE asking or remembering. Cross-cutting
`research/psychology/` applies to decision-heavy asks.

When a run needs knowledge the corpus lacks — or corpus proves
stale — append one line to
`~/.config/devin/research/gaps.md`: what was needed, what you did
instead (asked / degraded / bluffed), task context. That file is
`plan-researcher`'s work queue; unlogged gaps are how corpora stay
blind.

## The artifact — `work/<item>/plan.md`

`work/<item>/plan.md` at item level (chat-native tasks: plan block
in the response). Sections, in order:

verified premises (claim → verdict + evidence) · findings reshaping
scope · options (chosen + rejected-with-why, ATAM serves/sacrifices)
· slices (measurement-first when unmeasured; done-evidence each +
integration points) · scope fence · unknowns (owner + question
each) · risks + rollback · what-we-cut · honest ceiling.

A plan an engineer could execute — or a human could approve —
without the conversation is the bar.

## Anti-rationalization — the excuses this skill exists for

| You think | Reality |
|---|---|
| "It works, it's just slow" | Works-but-slow is a defect until proven essential. Measure, name the tradeoff, or cut it. |
| "X is probably the bottleneck" | Probably = `reasoned`. Slice 0 measures; rankings can't ship unmeasured. |
| "We need a bigger model / more infra" | That pays to preserve accidental complexity. Delete first, spend last. |
| "Add logging everywhere" | Every signal names the failure it catches. Noise is a named failure of observability. |
| "The architecture should be future-proof" | Unmeasured generality is speculative plumbing. Revisit triggers > preemptive complexity. |
| "I don't have enough data" | Then SAY so + name what's missing — asking is the output, bluffing is the failure. |
| "Nothing needs cutting" | Say why nothing needed cutting — an unexamined plan approves everything it saw. |
| "The corpus doesn't cover this vendor" | Log it to `gaps.md` — gate the decision, never bluff capabilities. |

## Red flags — STOP and go back a phase

- A latency/cost/scale claim with no number or no owner for the number
- An architecture decision with no named sacrifice
- "Essential" used to defend complexity that measurement hasn't proven
- Observability added without the signal→failure map
- An unknown phrased as a decision ("we'll use Kafka") instead of owner + question
- Async/fan-out/multi-agent structure introduced before measurement proves need
- Needed knowledge absent from corpus with no gap logged and no ask made

## Run artifacts

Runs live in `work/<item>/` per the work convention — first run
writes item `manifest.md`, each run adds `runs/NN-plan-system/`
(manifest + report), `plan.md` sits at item level. Resume: check
`work/` for a matching item; trust its files over recollection.

## The close — plain language

The run's last output — the closing message, and `report.md`'s
verdict — reads for a non-team-member: what the design says to
build, what it trades away, what's still undecided and who owns
it, what was cut. Everyday words, short sentences; a technical
term that can't be avoided is explained in a few words on first
use. Numbers, metrics, and grades stay exact — it's the language
around them that simplifies.

## Boundary — who owns what

- **`plan-code`** owns code-ticket implementation plans — a system
  ask that's really "add this endpoint" routes there.
- **`plan-ui`** owns interface/UX design — dashboard visuals route
  there; the data path underneath stays here.
- **`plan-skill`** owns designing agent skills/procedures/evals.
- **`plan-researcher`** writes corpus files — "research consensus
  protocols" routes there; a plan hitting a canon boundary logs
  the gap for it.
- **`coder`** owns implementation — plan-system hands slices down.
- **`executor`** consumes the spec; **`debugger-deep`** owns
  "the system is failing" diagnosis; **`reviewer`** owns diff
  defects.
