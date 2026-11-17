# novel — light-novel chapter writing skill

Project: a skill that takes a rough sketch (plot beats, notes, outline)
and produces a light-novel chapter of ~1k–1.5k words.

Core requirements (from owner):
- Very easy, simple language — readable without effort.
- Flowing organization — a reader can follow and understand without
  re-reading.
- Grounded in attention/engagement psychology where it can be made
  operational — derived formulas preferred over vague advice.

## Layout

- `research/` — R&D: chapter craft, attention psychology, readability
  formulas, competitive teardown of writing skills/prompts
- `skill/` — the SKILL.md draft + reference files (formulas, checklists,
  style guide)
- `examples/` — `sketches/` (inputs) and `chapters/` (outputs) used for
  iteration
- `bench/` — `items/` fixtures (sketch + rubric) and `runs/` reports
- `drafts/` — working chapters and iteration scratch

## Repo conventions this follows

- Same evidence bar as the rest of the repo: every claim about the
  skill's behavior gets a bench number or an "unverified" tag.
- When the skill is finalized it mirrors to `skills/<name>/` and
  `~/.config/devin/skills/<name>/` (copy the whole dir, both sides).
- Ground truth / rubrics live outside any bench fixture repo an agent
  will read mid-run.
