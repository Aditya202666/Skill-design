---
name: plan-system
description: >
  Design systems and architecture — agent systems, pipelines,
  coding systems, observability/logging placement, efficiency,
  scalability. Every element names quality attributes served AND
  sacrificed (ATAM); essential vs accidental complexity is split;
  "works but slow" is a defect until proven essential and "fast
  enough" is a number (metric + percentile + condition + reason).
  Measurement precedes remediation. Produces
  work/<item>/runs/NN-plan-system/plan.md.
  Use for "design this system", "architecture for X", "where should
  logging go", "make this faster", "how do we scale/structure this",
  "add observability" — even when they don't say "plan". NOT for
  code implementation tickets (plan-code), interface/UX design
  (plan-ui), skill design (plan-skill), deep research
  (plan-researcher), or root-causing a live failure (debugger-deep).
  Read-only on the repo: this skill produces a design — it never
  implements; execution routes to coder/executor.
---

# plan-system — architecture is tradeoffs declared, not boxes drawn

This skill owns the phase before systems get built: **what the
design should be — and what can't be decided yet.** The stance is
cut-don't-approve: it removes accidental complexity, refuses to
certify "works but slow," and says "I don't know — need X
measurement" instead of bluffing. Undeclared sacrifice is a finding.

## The Iron Law

```
NO PLAN WITHOUT CHECKED CLAIMS, OWNED UNKNOWNS, NAMED CUTS —
AND EVERY SACRIFICE DECLARED
```

**A plan run is read-only on the repo.** It changes nothing outside
`work/<item>/` — suggest, never edit (the sole exception: the
`.gitignore` entry for the work dir — see Run artifacts). The report
states clean hands as a checkable claim (`git status` clean outside
work artifacts + the gitignore line), not asserts it. A "go ahead"
from the requester starts a `coder`/`executor` run — it doesn't
extend this one.

## The Spine — run in order

```
S0 ASK      restate the ask verifiably — what does done look like?
S1 CLAIMS   extract every factual claim the ask makes
S2 VERIFY   grade each: confirmed / partial / refuted + evidence
S3 SWEEP    existing-work search — incumbent systems, prior
            decisions, obligation audit (promised vs delivered)
S4 GATE     research-sufficiency — what's missing → ask, never bluff
S5 OPTIONS  diverge then converge — the space enumerated (≥3 real
            shapes, or "only N exist"), anchored to the best-known
            external reference, scored on shared criteria;
            chosen + rejected-with-why + chosen's own weaknesses
S6 SLICES   work units, each with verifiable done-evidence; every
            requirement in the ask mapped to a slice
S7 UNKNOWNS what the plan can't decide → owner + question
S8 CUT      what we removed and why — required, not optional
S9 CEILING  honest limit — declared only after the reference check:
            "nobody solved it" is a finding, "we haven't looked" is
            a failure → "I don't know how — need X research/data"
```

## System mode — measurement is the precondition

Load `~/.config/devin/research/system-design/fundamentals.md`
BEFORE planning. S4 is mandatory and S9 expected — system design
without domain data is this mode's named failure. `reasoned`/`assumed`
on a load-bearing claim while a probe is reachable is a finding
against the run, not a grade — probe or explain; every one lands in
the plan's assumption register (claim · why unprobed · owner ·
check), and the extraction surface is reported ("claims found: N").

- **"Fast enough" is a number.** Metric + percentile + condition +
  reason, or the plan's first slice is measurement. "Make it
  faster" with no numbers → the done-state IS the instrumented
  baseline, and bottleneck rankings stay `reasoned`-graded until
  measured. No profiler → instrument: per-stage traces and token
  counts ARE the profiler for agent systems.
- **Brownfield vs greenfield fork.** Measurement-first applies when
  something exists to measure. Greenfield inverts it: there is no
  baseline — the quality-attribute scenarios ARE the targets, and
  measurement moves to post-build instrumentation slices. Demanding
  a baseline for a system that doesn't exist is the same bluff in
  the other direction; structure the scenarios don't demand is the
  symmetric one.
- **Unanswerable unknowns gate, they don't evaporate.** When the
  S4 ask goes unanswered — nobody can supply the number, access,
  or context — the dependent decision is marked `[GATED]` and the
  plan continues what it can decide (same mechanic plan-ui uses).
  Assumed-away is the failure, not the gate.
- **ATAM-lite per element.** Quality-attribute scenarios come
  first — stimulus → measurable response, prioritized importance ×
  risk (utility-tree-lite); they are the targets the design must
  satisfy, not a wishlist. Then every design element names
  attributes served AND sacrificed. An element serving everything
  sacrifices nothing — that's a tell.
- **S3 — grade the incumbent against its own bar.** The sweep maps
  what exists AND audits it against what it was supposed to do:
  the incumbent's own requirements, graded met/unmet with evidence.
  Unmet obligations are findings and become the plan's real target —
  an under-delivering system is the spec the new work must close,
  not context to accommodate. When the original spec is lost, the
  ask's expectations stand in, named as such.
- **S5 — diverge before you converge.** Enumerate the option space
  first: the meaningfully different architectures that could serve
  (≥3, or "only N real options exist — here's why"). Compare on
  shared criteria you name — latency, cost, operability, blast
  radius — not one criterion per option, which rigs the table. Each
  option carries strengths AND weaknesses + risk + cost; the chosen
  one's weaknesses are stated as honestly as the rejected ones'.
  Say where the problem is easy vs hard (strength is per-area, not
  global). End with: what evidence would change the pick.
- **S5 — the best-known-world anchor.** Before scoring, name the
  strongest external reference for this problem class — the
  production system, published design, or postmortem the field
  already proved (T0/T1-tier per the researcher's source bar, not
  listicles). Options are scored against it, not only against each
  other — a space enumerated only inward misses the option the
  world already found. A short live check is in-scope for this run;
  a hunt needing depth routes to `plan-researcher`/a logged gap —
  but "we didn't look" is not a legal anchor.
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
- **Safety is a quality attribute, named like the rest.** Blast
  radius and reversibility are ATAM axes, not afterthoughts: every
  element that can destroy or corrupt gets its gate named — the
  irreversibility gate for destructive actions, least-agency
  credentials (workload/agent identity, never ambient human
  permissions), dev/prod separation (prod unreachable from the
  working context), expand→migrate→contract for breaking data or
  shared-contract changes, a kill-switch or rollback path per risky
  element, and a named restore path where state can be lost. The control-layer
  principle: the model's or operator's *judgment* is not the safety
  boundary — enforcement sits between intent and execution. Canon:
  `~/.config/devin/research/agent-ops/safe-changes.md` — load it
  when the design touches agent action surfaces, destructive ops,
  or data migrations.

## Corpus + gap logging

Domain canon: `~/.config/devin/research/system-design/` — check
BEFORE asking or remembering. Agent-safety canon:
`~/.config/devin/research/agent-ops/safe-changes.md` — destructive-
action gates, least agency, dev/prod separation. Cross-cutting
`research/psychology/` applies to decision-heavy asks.

When a run needs knowledge the corpus lacks — or corpus proves
stale — append one line to
`~/.config/devin/research/gaps.md`: what was needed, what you did
instead (asked / degraded / bluffed), task context. That file is
`plan-researcher`'s work queue; unlogged gaps are how corpora stay
blind.

## The artifact — `runs/NN-plan-system/plan.md`

`work/<item>/runs/NN-plan-system/plan.md` inside the run dir — never
overwritten; a re-plan produces the next run's `plan.md`, preserving
every prior version. The item-level `plan.md` is a two-line pointer
to the latest. (Chat-native tasks: plan block in the response.)
Sections, in order:

verified premises (claims found: N → verdict + evidence each) ·
incumbent obligation audit (promised vs delivered, met/unmet each) ·
findings reshaping scope · options (space enumerated ·
best-known-world anchor named ·
shared-criteria comparison, ATAM serves/sacrifices · chosen +
rejected-with-why · chosen's weaknesses · flip condition) ·
requirement→slice coverage map (unmapped = finding) · slices
(measurement-first when unmeasured; done-evidence each +
integration points) · scope fence · unknowns (owner + question
each) · assumption register (claim · why unprobed · owner ·
check) · risks + rollback · what-we-cut · honest ceiling (checked against: <reference>).

A plan an engineer could execute — or a human could approve —
without the conversation is the bar. The run report closes with the
clean-hands claim: no repo files modified outside `work/` + the
`.gitignore` entry — verified, not asserted.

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
| "X is just how it is" | In software the limit is usually craft, not physics — name who solved it better, or the ceiling is unearned. |
| "The incumbent does its job" | Graded against what it was supposed to do, or that's an opinion — the obligation audit decides, not the vibe. |
| "Two options is enough" | Two is the count *after* the space is enumerated — the enumeration IS the work. One real option + one strawman fails S5. |
| "The chosen option doesn't need a weakness list" | ATAM is the tradeoff bar — a pick with no named sacrifice fails it. State the weaknesses + flip condition. |
| "The user's go-ahead means implement" | A go-ahead starts an executor/coder run. A plan run never edits the repo. |
| "The agent/operator wouldn't do anything dangerous" | Intent is not enforcement — the incident record is boring intent meeting substrate surprise. Gate the action surface. |
| "We can add rollback later" | Revert path is a design element — a risky element without one fails the same bar as an unnamed sacrifice. |
| "The corpus doesn't cover this vendor" | Log it to `gaps.md` — gate the decision, never bluff capabilities. |

## Red flags — STOP and go back a phase

- An edit/write tool fired on a repo file mid-plan — this run is
  read-only outside `work/`; implementation is a new run's job
- A latency/cost/scale claim with no number or no owner for the number
- An architecture decision with no named sacrifice
- An incumbent accepted as context without grading it against what it was supposed to do
- Options scored against each other with no external reference named
- A ceiling declared without the reference check — "nobody solved it" ≠ "we haven't looked"
- "Essential" used to defend complexity that measurement hasn't proven
- Observability added without the signal→failure map
- An unknown phrased as a decision ("we'll use Kafka") instead of owner + question
- Async/fan-out/multi-agent structure introduced before measurement
  — or, greenfield, the target scenarios — proves need
- An element that can destroy or corrupt (data, prod state, shared
  systems) shipped with no named gate, revert path, or restore path
- Needed knowledge absent from corpus with no gap logged and no ask made

## Run artifacts

Setup order, every run: (1) `work/` (or `.devin/work/`) is gitignored —
check `.gitignore`, append the entry if absent (create the file if
needed); for this read-only skill it is the *sole* exception to the
fence, and the report names it. (2) The ticket goes on record:
name/number + details (file path, or the ask verbatim from chat) in
the item manifest — `none — ad-hoc` when there is none. (3) Layout
follows the work convention exactly — no flat dumps, date-prefixed
dirs, or invented filenames. (4) Scratch probes and throwaway test
files live in `tests/` at repo root — gitignored like `work/`
(append the entry during setup). If the repo already has a real
committed `tests/`, use `work/tests/` instead — never hide real
tests.

Runs live in `work/<item>/` per the work convention — first run
writes item `manifest.md`, each run adds `runs/NN-plan-system/`
(manifest + `plan.md` + report), and the item-level `plan.md`
pointer is updated to the newest run. Each run ends by appending
its line (dir, date, verdict) to the item manifest's run index
and, before `report.md`, updating `context.md` (where it stands ·
bugs · test+connect finds · start-here) + the item's
`work/index.md` row — they are the next session's memory.
Resume: check `work/` for a matching item — read its
`context.md` first; trust its files over recollection.

## The close — the message is the deliverable

The closing message is what the requester reads — `report.md` is the
annex. Six blocks, in order (an empty one says so, it isn't skipped):

1. **The problem** — what was asked, in plain terms.
2. **The verdict** — what the design recommends, one line.
3. **The substance** — the options compared on the shared criteria,
   which is recommended and why + what it trades away, its honest
   weakness, and the flip condition.
4. **Verified vs assumed** — what was measured vs what's still
   `reasoned`; every material claim left unprobed, each with
   owner + named check.
5. **Still open** — the undecided unknowns and who owns each; what
   was cut.
6. **Next action** — what the reader decides, or which skill picks
   the plan up (`executor`/`coder`).

Explain the run's subject as a flow, not a file list. Cover every
part the subject touches, in the order it runs — including whatever
it touches outside the artifact: each external system, consumer,
or dependency gets a bounded explanation (what it is, why it
matters at this touch-point, and what the new behavior implies
at that boundary — duplicates, ordering, partial state) or a
named assumption with its check — never a bare name the reader
must resolve themselves.
Every term used is defined at first use or pointed. If explaining
a touch-point needs a fact that isn't checkable, the unknown is
stated — not papered over or invented.

Format the close as bullet points — the reader scans, not reads.
Every file or code reference is a link to the file (and line where
it matters), not a path the reader must hunt for.

Everyday words, short sentences; a technical term that can't be
avoided is explained in a few words on first use. Numbers, metrics,
and grades stay exact — the language around them simplifies. The
reader must be able to approve or redirect without opening a file —
thin is the failure, not length.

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
