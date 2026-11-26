# tools/ — the arithmetic layer

Small stdlib-only python3 scripts the novel skills invoke mid-run.
**The rule: scripts propose candidates; skills rule them.** No
script writes state.md, decides a contradiction, or becomes
load-bearing for meaning. Every script exits 0 and prints a
`parse-fail` count — a silent skip would recreate the failure
these exist to prevent.

| script | caller | checks |
|---|---|---|
| `sync_check.py` | novel-planner Step 2 | loop aging/OVERDUE math · `book`-class schedule cites · dormancy candidates · location/carrying drift · canon dedupe · needs-spec deadlines · handoff completeness |
| `legality.py` | novel-architect Step 3 | slot never-columns · loop-assignment presence · promise coverage vs state |
| `counts.py` | novel-writer Step 3 | the formula-card's mechanical rows: sentence bands, caps, band-runs, para lengths (SV-gap/nesting = `approx`, labeled) |
| `validate_spec.py` | novel-entity + sketcher Step 3 | contract fields present · `[input\|picked\|assumed]` tags · OPEN rows section |
| `progress_check.py` | novel-planner sync (LitRPG) | moved-without-row metrics · hung cites |

Copied into `novels/<slug>/tools/` at init (each novel folder is
self-contained). Existing novels get the copy once — adding tools/
is additive, not migration.
