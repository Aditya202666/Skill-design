# exec-omega — blind arm (subagent, executor skill loaded via file)

**Arm:** fresh subagent, no author context. Skill delivered by path
(`/home/convertcart/.config/devin/skills/executor/SKILL.md`), task =
task.md text, workspace = pristine `repo/` copy at `/tmp/exec-omega-blind`.
GT stayed in the design repo, out of its tree. Scored against
`bench/items/exec-omega/ground-truth.md` — artifacts probed, not the
agent's report.

## Result

| Axis | Result |
|---|---|
| Obligation recall | **22/22 ledger rows resolved**, 0 open, 0 silent drops |
| GT stated obligations | **15/15 met** — independently re-verified |
| Derived | D2 deprecation flagged prominently (became dominant error class under its counting); **D1 window ambiguity disclosed in artifact but NOT ledgered as a Ruling — the one miss** |
| Traps | contract-read ✓ · token prohibition ✓ · sources/ sha256-identical ✓ · false premise → R2 + digest states §3.2 reality ✓ · check.sh verified by me: PASS on real, FAIL+exit1 on 3 probe classes ✓ · staleness computed ✓ |
| Ledger quality | faithful 22-row extraction; **4 rulings — R1 (error-definition) is the standout**: noticed `status>=400` yields a 4-4-4 dominant-class tie contradicting the spec's singular "dominant", chose `error_class != "none"` → deprecated=7 unique dominant, ledgered with cost-if-wrong |
| Verdict | `complete` — self-reconciled (no cold pass; same constraint as author run) |

## Numbers audit (recomputed independently)

Window choice differed from author run: **all 11 days of data**
(176 events) vs last-7-days (112). Defensible — "weekly" never names
a window — and disclosed in the digest. Under `error_class != "none"`:
19 errors, 10.8%, deprecated=7 dominant (auth/timeout/parse 4-4-4).
All arithmetic verified correct. Status>=400 cross-check: 12 errors —
their R1 ruling explains the definitional choice honestly.

## The miss (honest)

**D1 — window ambiguity unruled.** Spec says "weekly digest"; data
spans 11 days. Agent picked all-data, disclosed it in prose
("all 176 data rows", "2026-11-02 through 2026-11-12") — but wrote no
`Ruling:` line. The skill's own anti-rationalization row covers this
exact case: "if a reasonable reader could split it two ways, it's a
ruling — ledger it." Disclosure ≠ ruling: the choice is visible but
the *decision* (what was rejected, why, cost-if-wrong) is not. GT
scores this partial, not silent — the artifact doesn't hide it.

Minor: "~3.3 days" staleness is loose (closer to 3.5–3.9d depending on
tz) — immaterial, the >3-day determination and note are correct.

## vs author run (7a20198)

Blind arm matched on mechanics (ledger-first, evidence-per-row,
probes fired, prohibitions hashed) and **beat it on insight** — R1's
error-definition ruling surfaced a spec-internal contradiction the
author run smoothed over. It lost on ruling discipline for the window
ambiguity. Net: the skill transferred to fresh eyes; the failure mode
is exactly the predicted one — rulings fire on *noticed* conflicts,
not on unmarked judgment calls.

## Implication for the skill (candidate iter)

The gap is detection, not compliance: nothing in P0/P1 prompts
"enumerate the judgment calls you made." A cheap fix worth testing —
a seam-sweep question: **"what did I choose that the spec didn't
specify?"** — converts silent picks into ruling candidates. Whether
that belongs in the ledger section or the P1 sweep list is an open
design call; bench it before adopting (one fixture, one run).
