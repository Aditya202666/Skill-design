# novel — the serialized light-novel skill suite

Seven skills running a whole book, not a chapter:

| skill | owns |
|---|---|
| `novel-premise` | book-level design — premise contract + MC/opposition/world specs |
| `novel-architect` | the spans above the chapter — `plans/book.md` (~500-ch sequence, capital-P ledger, escalation budget) · arc skeleton (~100 ch) · phase maps (~10 ch) |
| `novel-planner` | continuity + direction — `state.md` (bounded living index), `log.md` (append-only history), direction briefs, sync + audits; canonical home of `tools/` |
| `novel-sketcher` | idea → spec-complete chapter sketch (want / price / questions / causal beats) |
| `novel-writer` | sketch → ~1–1.5k-word chapter — reader-side spec + formula card + cold-reader probe |
| `novel-entity` | any story entity at spec depth — people, creatures, places, abilities, items, orgs |
| `novel-runner` | pipeline routing — run-state ledger names the next stage |

Core requirements (from owner):
- Very easy, simple language — readable without effort.
- Flowing organization — a reader can follow without re-reading.
- Grounded in attention/engagement psychology where it can be made
  operational — derived formulas over vague advice.

## The arithmetic layer — `novel-planner/tools/`

Python3-stdlib scripts the skills invoke mid-run (copied into each
novel's `tools/` at init). **Scripts propose candidate flags; the
skills rule them** — no script writes state, decides a
contradiction, or generates prose: `sync_check` (aging/dormancy/
drift math), `legality` (phase-map slot grammar), `counts` (the
formula card's mechanical rows), `validate_spec` (contract shape +
provenance tags), `progress_check` (LitRPG ledger deltas).

## Measured (not asserted)

- ~120-ch synthetic history (`bench/runs/L-longitudinal/`): state.md
  held at 51 lines/1.9 KB; book-class loops don't spam OVERDUE
  (L-7 age-117 clean, cited to book.md B-3); genuine aging pressure
  still fires (L-12 age-33); cold-path grep retrieves dormant
  entities instantly.
- Prose: formula-card band re-derived from 5 produced chapters —
  9.6–12.5w avg → standard register ~10–13w (old 12–15 mass-market
  band sat high for dialogue-heavy light-novel register); density
  dial: lean ~8–11 / standard ~10–13 / rich ~13–18.
- ~500-chapter support is `designed`, not `proven` — the 120-ch
  fixture is the first longitudinal measurement; real serialization
  supersedes it.

## Layout

- `skill/` (stale draft dir — the suite lives at `.devin/skills/novel-*/`)
- `research/` — R&D incl. `state-and-canon-rnd.md` (the 500–1000-ch
  design argument + its honest bounds)
- `bench/` — `items/` fixtures (incl. `L-*` longitudinal family,
  `c5-map-drift`) and `runs/` reports

## Repo conventions this follows

- Every claim about a skill's behavior gets a bench number or an
  "unverified" tag.
- Mirrors live at `skills/novel-*/` + `~/.config/devin/skills/novel-*/`
  (copied whole-dir from `.devin/skills/novel-*/`, both sides).
- Ground truth / rubrics live outside any bench fixture repo an agent
  will read mid-run.
