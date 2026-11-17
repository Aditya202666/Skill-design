# R&D — sketch-design canon for the companion `novel-sketcher`

2026-11-24. Second plan-researcher pass — the upstream half of the
pair. Trigger: the writer's intake stage exists only because
sketches are thin; a skill that *produces* good sketches moves that
work upstream where it gets done deliberately.

## What was written

- `corpus/fiction-craft/sketch-design.md` — what a chapter sketch
  must carry to be draftable: the story-side/reader-side boundary,
  the sufficiency bar (thick-beats + StoryWriter + DOC ablations —
  detail must live IN the plan representation), Swain scene/sequel
  beat rules, the marked-secret rule, the question minimum, the
  chapter-job menu, a 10-fault failure taxonomy, the bare-idea
  elicitation wave, and a one-page sufficiency checklist.

## The architecture decision (recorded)

- **novel-sketcher owns the story side** — idea/notes → the field
  contract: POV+WANT · PROMISE/job · PRICE · OPEN questions ·
  OWED facts · HOOK · PRIOR + the causal beat chain. It can
  *suggest* secret-awareness (story material) but never locks
  ordering.
- **novel-writer keeps the reader side** — READER-ENTRY/EXIT,
  K-MODE, pull-curve, spike, skeletons, prose, probe. Unchanged.
- **The contract between them IS `intake-fields.md`** — already
  written. When fed a spec-complete sketch, the writer's intake
  becomes validation (confirm fields → derive reader-state);
  when fed a plain sketch it derives as today. Nothing is
  removed — the work moves upstream.
- The sufficiency checklist in sketch-design.md §8 doubles as
  the writer's intake validation list — same rows, two ends.

## What it means for the next build

| sketcher requirement | source canon |
|---|---|
| turn idea/notes into beats | Swain scene/sequel units + therefore/but joints |
| make the chapter "about" something | chapter-job type-set (chapter-types.md) |
| open the right questions | Loewenstein gap conditions + PITQ formulability + marked-secret rule |
| land a real turn | logical-but-unanticipated outcome (yes-but/no-and) + priced cost |
| handle "I only have a vague idea" | options-as-elicitation wave (premise-design §3, measured) |
| ship nothing undraftable | the sufficiency checklist — sketcher's own verify gate |

## Still open

- Whether elicitation transfers intact to chapter scale
  (premise-scale is measured; chapter-scale is the same
  mechanism, untested separately) — bench question.
- Whether a spec-complete sketch measurably improves writer
  output vs a plain sketch — a natural extra bench arm:
  same story, sketched-by-skill vs sketched-by-hand.
- Name: `novel-sketcher` (recommended — pairs with `novel-writer`).

## Next

plan-skill run for `novel-sketcher` — this digest + sketch-design.md
are its input shelf.
