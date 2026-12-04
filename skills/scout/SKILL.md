---
name: scout
description: >
  Evaluative screening for "which X" questions — extracts your
  criteria first (must-haves vs weighted preferences), scans the
  candidate universe with a declared method, builds a criteria ×
  candidates evidence matrix where every cell carries source +
  grade, and ranks a shortlist with a rank-distribution and an
  honest unverifiable tail. Use for "which stock/tool/vendor/bank/
  business/company/phone/insurance", "compare A vs B", "best X for
  me/Y", "what kind of X should I pick" — even without the word
  "scout". NOT for canon-building/deep domain research
  (plan-researcher), deliberating a framed high-stakes decision
  (council), executing a decided spec (executor), or trivially-
  known picks.
---

# scout — the screen, not the debate

Most "which X" asks don't need deliberation — they need a screen:
criteria written first, a universe declared, evidence graded per
cell, a ranking that admits its own uncertainty. A fluent
recommendation you can't audit is a guess in a nicer font; the
matrix is the deliverable because it's checkable.

## The Iron Law

```
GATES BEFORE SCORES. CRITERIA BEFORE CANDIDATES.
WEIGHTS AFTER RANGES. NO CELL WITHOUT EVIDENCE.
NO SHORTLIST WITHOUT A DECLARED UNIVERSE.
```

## The pipeline — load protocol.md, this is the spine

```
P0  MODE      given-candidates / universe-scan / archetype
P1  CRITERIA  elicit gates + prefs — master-list prompting,
              rejection probe, provisional weight order
P2  UNIVERSE  declared generation method + coverage N/M/K
P3  FILTER    conjunctive gates; empty-survivors is a finding
P4  DEEP-DIVE graded-evidence dives, parallel, per-candidate bear
P5  WEIGHTS   re-elicited on observed ranges (swing/ROC)
P6  MATRIX    absolute-scale cells, evidence column, empty allowed
P7  RANK      simple aggregation + rank-distribution + sensitivity
P8  VERDICT   shortlist + tradeoff narrative + honest tail
```

## Standing rules

- **Criteria before candidates** — objectives-first elicitation;
  people omit ~half their criteria unprompted. Master-list
  prompting and the rejection probe are required, not optional.
- **Intake coverage is measured, not counted** — the domain's
  decisive personal variables get enumerated (P1 step 7); every
  one is asked or named as skipped in the verdict's coverage
  line. A 4-question wave that leaves a decisive variable unasked
  is a defect, not efficiency.
- **Gates are not preferences** — must-haves are noncompensatory;
  they eliminate in P3 and never enter the weighted score.
- **Weights are provisional until ranges exist** — blind-elicited
  weights are mis-specified by construction; re-elicit on the
  observed distribution.
- **Evidence quality is a column, not a penalty** — unverified
  cells are marked, never silently down-weighted or vibe-filled.
- **Score is decision-support, never the verdict** — the tradeoff
  narrative ships with the ranking.
- **Freshness declared** — time-sensitive cells carry as-of dates;
  fluent-but-stale answers are the named failure.
- **Cheap exits are honest** — `empty-set`, `degenerate-pool`,
  `criteria-conflict`, `insufficient-information` are all valid
  verdicts; a forced rank is not.

## Run artifacts

Runs live in `work/<item>/runs/NN-scout/` per the house
convention: `criteria.md` (gates + prefs + provenance +
provisional weights), `matrix.md`, `dives/` (per-candidate),
`verdict.md`. Setup: `work/` gitignored → ticket on record →
layout. Sensitive personal criteria stay in `work/` — local and
gitignored. Scratch probes/tests live in `tests/` at repo root —
gitignored like `work/`; if the repo already has a real `tests/`,
use `work/tests/` — never hide real tests.

## The close — six blocks

Problem · verdict · substance (the matrix's story — shortlist,
deciding criteria, near-dominated casualties) · verified vs
assumed (cell counts: graded N/N, unverifiable named) · still
open · next action (pick, dig deeper on a cell, or hand to
council). Plain English only — a non-technical reader must
follow it: everyday words, no jargon, short sentences; the
reader may never have seen this domain. Explain the subject as
a flow, not a file list: every
part it touches outside the matrix (external system, consumer,
dependency) gets a bounded explanation or a named unverifiable —
never a bare name the reader must resolve. Bullet points; every
file/code reference is a link, not a path to hunt for.

## Boundary — who owns what

- **`plan-researcher`** owns durable canon ("what does the field
  know"); scout answers *this user's* evaluative question now.
  Canon gaps hit mid-run get logged to `gaps.md`, never written.
- **`council`** owns deliberation on framed decisions — scout
  ends at ranked shortlist; finalists needing values/tradeoff
  judgment hand off with the matrix as the record.
- **`executor`** owns pick-then-implement chains.
- **`elicit`-shaped intake** for personal criteria borrows
  council's intake subset (objectives-first) — one skill's
  machinery, not a duplicated battery.

## Canon

Method canon: `~/.config/devin/research/decisions/screening.md`
(load at P0 — always) + `decisions/quality.md` (EVI stop-rule,
overprecision). Domain canon per ask: `product/direction.md` for
product/tool bets, `psychology/judgment-and-decision.md` for the
bias hygiene, `explanation/report-craft.md` for the close's
flow/boundary rules. Missing canon for the ask's domain → log
`gaps.md`.
