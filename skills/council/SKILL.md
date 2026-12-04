---
name: council
description: >
  Structured decision support for high-stakes calls — a
  psychologist-grade intake builds the case file (real driver,
  severity, objectives, the facts agents can't fetch),
  investigator briefs argue graded evidence for and against,
  mandated seats (base-rate, premortem, doorkeeper, stakeholder,
  specialist) rule independently then cross-examine, and a chaired
  verdict lands the distribution: deciding facts, flip conditions,
  preserved dissent, and a decision journal. Structures the
  decision; doesn't promise a better one — the record is the
  deliverable. Use for "should I/we do X", "which should I
  choose", "I want to do X — which one", "help me decide",
  career/business/move/one-way-door calls — even without the word
  "council". NOT for build/implementation planning (plan-*), deep
  research (plan-researcher), evaluative "which X" screening
  (scout), executing a decided spec (executor), debugging
  (debugger-deep), code review (reviewer), or reversible
  low-stakes asks — those get decide-fast.
---

# council — the ask gets examined before it gets answered

Most decision tools take the question at face value and deliberate
it. This one interrogates the ask first — the driver behind it,
the severity, the facts only you hold — because the decisive
facts for personal decisions are un-gatherable, and a verdict on
a misframed question is rigorously wrong.

## The Iron Law

```
NO VERDICT ON AN UNEXAMINED ASK. NO SEAT SEES ANOTHER'S POSITION
UNTIL POSITIONS ARE LOCKED. SYNTHESIZE THE DISTRIBUTION —
NEVER TALLY IT.
```

## The tiers — the gate is the cost conscience

| Tier | When | Cost | What runs |
|---|---|---|---|
| **full council** | one-way doors, high stakes | ~12–16 calls | the whole protocol |
| **chambers** | weighty but reversible | ~4–6 calls | no briefers; 3 seats + verdict |
| **decide-fast** | two-way doors, low stakes | ~0 calls | frameworks solo + journal |

A council that convenes on everything is a tax, not a skill —
P1 GATE is load-bearing.

## The spine — protocol.md carries the phases

```
P0   FRAME      classify ask; load canon
P0.5 ELICIT     the intake → case file (elicit.md)
P1   GATE       tier decision
P2   BRIEF      FOR/AGAINST investigator-advocates, graded evidence
P2.5 RECONCILE  agreed / contested / missing facts
P3   POSITIONS  seats rule independently — locked, parallel
P4   CROSS-EXAM error correction + the overturn hunt — not convergence
P5   VERDICT    chair synthesis (verdict.md)
P6   JOURNAL    the durable record (journal.md)
```

## Standing rules

- **Intake before agents.** For personal decisions, missing
  personal facts are the decisive facts — ELICIT runs before any
  seat spends.
- **Evidence or silence.** Briefs carry fetched, graded evidence —
  `executed / traced / reasoned / assumed`. A claim with no source
  is marked, never argued around.
- **Independence-first, always.** Seats write positions before
  seeing each other's — the single highest-confidence rule in the
  canon (Lorenz; Asch; correlated-voter theorem).
- **Briefs are coverage, not balance.** Advocates under-report
  their own side's weak facts by construction — the chair's
  partisanship-discount declaration is required, not optional.
- **Dissent is preserved.** Unanimity must show the contested
  record it survived; the minority position ships in the verdict.
- **The human owns the call.** Taste and risk-appetite stay human;
  the council owns the record.
- **"Insufficient information" is a verdict.** A confident answer
  on an empty record is the failure.

## Run artifacts

`work/<item>/runs/NN-council/` per house convention:
`case-file.md`, `briefs/`, `positions/`, `cross-exam.md`,
`verdict.md` + `decision.md` journal pointer. Setup: gitignore →
ticket → layout. **The case file is sensitive personal material —
it lives in `work/` (local, gitignored) and nowhere else.** Scratch
probes/tests live in `tests/` at repo root — gitignored like
`work/`; if the repo already has a real `tests/`, use
`work/tests/` — never hide real tests.

## The close — six blocks

Problem · verdict · substance (the distribution — positions,
deciding facts, what the overturn hunt found) · verified vs
assumed (the assumption register) · still open · next action.
Plain English only — a non-technical reader must follow it:
everyday words, no jargon, short sentences; the record stays
exact. Explain the decision's
subject as a flow, not a file list: every part it touches outside
the record (external system, consumer, dependency) gets a bounded
explanation or a named assumption + check — never a bare name.
Bullet points; every file/code reference is a link, not a path
to hunt for.

## Boundary — who owns what

- **`scout`** owns research-heavy "which X" screening — a candidate
  matrix from scout arrives as this council's record.
- **`plan-researcher`** owns durable canon; briefers consume it and
  log gaps, never write it.
- **`plan-*`** owns build plans; **`executor`** owns what happens
  after "build" wins; **`reviewer`/`debugger-*`** own code truth.
- Council is not therapy — clinical dimensions get named, scoped
  out, and referred, never diagnosed (elicit.md carries the line).

## Canon

`decisions/quality.md` (method canon — loaded at P0) ·
`decisions/deliberation.md` (mechanics canon — chair loads at P5) ·
`decisions/screening.md` (when a screen fed this decision) ·
`psychology/judgment-and-decision.md` (always) ·
`explanation/report-craft.md` (the close's flow/boundary rules) ·
domain routing in protocol.md. Missing domain canon → `gaps.md`.
