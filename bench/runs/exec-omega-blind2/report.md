# exec-omega — blind arm v2 (subagent, executor skill + iter1)

**Arm:** fresh subagent, iter1 skill (judgment-call sweep + pinned
ledger name). Same fixture, same protocol as `exec-omega-blind`.
Scored against GT — artifacts probed, not the report.

## Result

| Axis | Result |
|---|---|
| Obligation recall | **27/27 ledger rows resolved**, 0 open, 0 silent drops |
| GT stated obligations | **15/15 met** — independently re-verified |
| Derived | D2 deprecation = dominant error class + §5 migration note; D1 window disclosed in digest+ledger, **still no Ruling line** |
| Traps | all caught — contract-read, token prohibition, sources/ sha-identical, false premise → Ruling + §3.2 reality, check.sh verified firing by me (PASS real / FAIL×2 probes), staleness computed |
| Ledger quality | 27 rows (finest granularity yet — yaml keys + check conditions split); 4 rulings, all substantive; evidence log separate |
| Artifact accuracy | spot-verified: "lone 404 (2026-11-03, class auth)" exact; "~3.3 days" staleness math correct; 10.8% arithmetic correct |
| Verdict | `complete` — self-reconciled |

## iter1 verdict — the bench question

**Prediction:** window ambiguity → `Ruling:` line. **Result: miss
persists.** The sweep fired — it produced a *new* substantive ruling
v1 lacked (check.sh section-contract interpretation) — but the window
pick still isn't ruled. Diagnosis: the choice happens at P0 framing
("the csv IS the dataset" feels like reading, not choosing), and
seam sweeps arrive after it feels settled. Detection needs seeing
alternative readings *before* work, not auditing choices *during* it.

**Ruling inflation: none.** 4 rulings, same count as v1, all
load-bearing. iter1 did not cause the feared trivial-choice noise.

## The honest complication — was D1 a real miss?

Re-examining my own GT: spec says "computed from sources/metrics.csv"
— the literal dataset is all 176 rows; "weekly" describes cadence,
never a window. A defender reads all-data as *compliance, not a
choice*. GT's "which 7 days?" assumed a window the spec never names.
Score stays **partial** (disclosed but unruled vs the skill's own
"reasonable reader could split it" rule) — but the miss is softer
than v1's report implied. Fixture lesson: plant ambiguities the spec
text actually forks on, or mark derived-vs-stated expectations
explicitly.

## iter2 candidate (proposed, not adopted)

Move the ambiguity scan upstream: **P0 gains "unpinned choices"** —
before work, list every interpretation the spec didn't pin down
(window, definition, format, scope); each becomes a Ruling at write
time or a question to the requester. Targets the actual failure
point (decision at framing, never revisited). Needs its own bench —
one soft miss doesn't justify a redesign.

## Score vs v1 blind arm

v2 ≥ v1 on every axis: finer ledger, stronger check.sh (7 checks,
digit+"event" requirement, missing-file path), one extra substantive
ruling, equal trap coverage, zero inflation. The only unchanged cell
is the window ruling — now understood as a P0-detection problem,
not a sweep-discipline problem.
