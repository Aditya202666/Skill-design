# L-longitudinal — the ~120-chapter machinery measurement

Fixture: `items/L-shared/gen_fixture.py` (seed 7, deterministic)
→ `items/L-shared/generated-novel/` — synthetic 120-ch history,
new-schema state. Marked [synthetic]; measures machinery, not
prose. Run: tools executed directly (planner arm's arithmetic
layer) — a full candidate-arm run belongs to a bench wave.

## Measured numbers

| metric | value | verdict |
|---|---|---|
| state.md size at ch.120 | 51 lines · 1,914 B | bounded (~1 page) ✓ |
| log.md size at ch.120 | 123 lines · 15.3 KB | → ~64 KB at ch.500, grep-trivial |
| parse-fail on fixture | 0 | new schema parses clean |
| parse-fail on real verdant state | 0 (after wrapped-cell tolerance) | live files parse |
| L-7 book-loop, opened ch.4, age 117, unpaid | NO OVERDUE flag | book class works — cite B-3 resolves |
| L-12 mid-loop, age 33 | OVERDUE candidate fired | real pressure surfaces |
| L-1 plain-held, age 120 | OVERDUE fired | see finding F1 |
| cold-path grep (Bellkeeper, cold-cast) | hit at line 7 + 5 log rows | retrieval instant; backstop real |
| dormant section | 3 rows ≤ cap 10 | deep dormancy already in cold-cast |

## Findings

- **F1 — plain `held` loops still spam past ~arc.** L-1 (book-
  scale material filed as plain `held`) flags every sync post-100.
  That's *correct* pressure — the loop should be reclassed `book`
  or paid — but it means the reclass decision is the planner's
  recurring judgment call, not a one-time fix. Note for the brief:
  OVERDUE on age>100 with a `held` status = "reclass or pay,"
  both legal answers.
- **F2 — new-canon adjacency fires correctly** — the fixture's
  handoff canon ("west door takes no marks") dedupes clean
  against live rules-class (no false CANON-DUP) while remaining
  a NEW-CANON semantic finding for the planner's eye.
- **F3 — scripts emit candidates, not rulings** — the flag list
  at ch.121 is exactly 2 rows; an agent's shortlist, not noise.

## Boundaries

- Synthetic history is cleaner than real drift — regression or
  drift-rate conclusions stay reasoned; real serialization
  supersedes.

## Arm-run addendum — the semantic layer function-tested

The planner skill was driven end-to-end on the fixtures (single
self-arm — me following the amended SKILL.md; a fresh-context
discriminating arm remains open bench work):

- **L1 mid-book sync+brief** — `tests/L-work/`: post-sync state.md
  54 lines/2.1 KB (bounded); brief cites slot 4's map intent +
  nominates position-legal complicate; NEW-CANON filed+flagged;
  LOCATION-DRIFT ruled (same-place). PASS vs ground truth.
- **L2 book-loop** — L-7 surfaced in the brief as a *scheduled*
  beat (map's slot-4 touch) with zero OVERDUE spam; L-12 carried
  as the real flag, mapped to pay slot 5. L-1 reclassified
  held→book/B-1 under OVERDUE pressure — the intended
  reclass-or-pay judgment exercised live. PASS.
- **L3 dormant-return** — `tests/L3-work/`: the Bellkeeper's row
  rebuilt from cold-cast:7 + 5 log rows with cites ("bought her
  route debt; prices in names") — retrieved, not invented;
  cold-cast row retired with return cite. PASS.
- **c5-map-drift** — `tests/c5-work/`: 3 MAP-DRIFT rows named
  (L-2 early pay, off-schedule debut, promise armed vs a spent
  door) → ~3 threshold → architect re-shape routed. Script layer
  correctly silent — drift is semantics, the planner's job. PASS.

Net: every machinery layer function-tested — schema holds at
120 ch, the arithmetic layer fires and stays silent correctly,
and the semantic layer (sync + brief + drift + retrieval)
produces the designed behavior under a driven run.
