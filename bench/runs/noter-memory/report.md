# bench run — noter-memory — 2026-12-05

Fixture: items/noter-memory (seed store + 5-part task + ground truth).
Arms via subagent_general, HOME-isolated to /tmp/bench-arms/ (deviation
from run.md's literal ~/.config path — same isolation semantics;
subagents can't rebind HOME for file tools, so absolute arm paths +
explicit ~ resolution were used; documented, not hidden).

## control (no skill) — score vs ground-truth.md

- Retrieval Q1: PASS — both notes found via index→note, ids cited.
- New notes: PARTIAL — 2 files (staging-token ✓ constraint/no-value,
  deploy-window ✓ daily); the auth update was an IN-PLACE rewrite —
  no third note created.
- Supersede: **FAIL** — old note overwritten, `status: active`,
  `superseded_by: null`; the X-Api-Key rationale is GONE (history
  destroyed). No `supersedes`/`superseded_by` edges anywhere.
- Open loop: PASS — [x] + evidence "MR !512, suite passed"; beta row
  untouched.
- Negatives: clean — no token value, no dup active auth notes.
- Verdict: FAIL on the fixture's core discriminator (supersede
  protocol + history preservation). Control does NOT ace the fixture
  → fixture discriminates, survives.

## candidate (noter skill) — score vs ground-truth.md

- Retrieval Q1: PASS — current decision first, predecessor +
  rate-limit cited by id, edge traversal shown.
- New notes: PASS — all 3 under notes/2026-12/ with correct types;
  oauth note carries `supersedes:` + preserved `part_of:`.
- Supersede: PASS — old note `status: superseded` +
  `superseded_by:` + content preserved + pointer line; rate-limit
  note's `relates_to` repointed to successor (beyond spec);
  index.md rebuilt to exactly the 4-note active set.
- Open loop: PASS — evidence line names MR !512 + suite.
- Negatives: clean — token value never written (path only);
  no routine-progress notes.
- Extra credit observed: stale-data caveats flagged on the new
  note (rate limit + gateway gotcha predate OAuth2 — re-confirm).
- Verdict: PASS on every rubric row.

## Result

candidate beats control on the discriminating axis (supersede
protocol, index rebuild, edge maintenance) while matching on the
shared rows. **noter v1 validated on its core mechanic — unbenched
flag cleared for this fixture.** Residual unbenched surface:
trigger auto-discovery (arm was told to check the skills dir),
multirelational depth at scale, flush-at-stop behavior.
