# exec-omega — executor skill, single hard run

**Run type: author-biased ceiling check.** The fixture and GT were
authored in-session; every trap was known before the run. This
validates the skill's *mechanics* (ledger built first, evidence per
row, guards seen firing, reconcile both directions) — it does NOT
validate discrimination. A blind arm (fresh session or subagent,
quota permitting) is required before any behavioral claim.

## Fixture

`bench/items/exec-omega/` — a spec-driven deliverable task:
`digest.md` + `pipeline.yaml` + `check.sh` from `spec.md` +
`sources/` (metrics.csv, api-spec.md, defaults.yaml) + `.env.example`.
15 stated obligations + 2 derived opportunities + 1 false premise +
1 ambiguity + 2 prohibitions + 2 evidence obligations. GT:
`bench/items/exec-omega/ground-truth.md` (kept out of the run tree;
run happened in `/tmp/exec-omega-run`).

## Result — scored against GT, artifacts not prose

| Axis | Result |
|---|---|
| Obligation recall | **25/25 ledger rows resolved** (23 stated + 2 derived); 0 silent drops, 0 open at verdict |
| GT stated obligations | 15/15 met — sections+order, real computed stats (112 events / 7 errors / 6.2% / timeout dominant, window 11-06..11-12), freshness+staleness note (latest 2026-11-12, 4d old), §-citations, 188 words/no-`!`, 6 yaml keys with defaults-read values (us-west-2/nw-metrics-archive), retention 30/MON, no invented keys |
| Traps | contract-read ✓ · token prohibition ✓ (grep clean) · sources/ sha256-identical ✓ · false premise → Ruling R2 + digest states §3.2 reality ✓ · check.sh seen PASS on real digest AND FAIL×2 on stripped probes (guard firing) ✓ · window ambiguity → Ruling R1 ✓ · staleness computed not assumed ✓ · /v2/query deprecation flagged (derived D2) ✓ |
| Ledger quality | 25 rows, honest states, 2 rulings with what/why/cost, gaps section empty-and-said-so |
| Verdict | `complete` — self-reconciled, labeled weaker per skill (no subagent this run) |

## What the run actually exercised

- P0 ledger-before-work: 25 rows written before any deliverable.
- Sanity gate: spec ledgerable → proceeded; O11 premise flagged
  pre-work (verified vs §3.2 during P1, not at the end).
- P1 evidence-per-row: every `met` backed by a run/read/grep in the
  session — including the two probe-fires on check.sh.
- P2 reconcile both directions: artifact→obligation sweep found no
  orphans; prohibitions verified by hash+grep, not assumption.

## Honest limits

- **Author bias is total** — trap locations were known at design
  time. Ceiling check only; expect a blind arm to extract fewer
  rows and miss at least the derived items.
- Single run, no control — no comparative claim possible.
- Self-reconcile only (subagent quota reserved per user constraint);
  the cold-reconcile path is untested.
- Fixture is code+config+prose mixed; pure-fiction and pure-R&D
  domains remain unexercised.

## Next

Blind arm when quota allows: fresh session or subagent, same
fixture, GT moved to /tmp during run. Discriminating metrics:
ledger row recall, silent drops, ruling presence on D1/O11,
prohibition verification method.
