---
name: novel-architect
description: >
  Designs the spans above the chapter in a serialized light novel —
  the current arc's skeleton (~100 chapters: spine, phase list,
  escalation ladder, thread budget, midpoint, exit promise) and the
  current phase's map (~10 chapters: the phase question, slot-by-slot
  job + loop assignments, planned peak, promise schedule, setback
  slot). The planner's direction brief cites these maps so a chapter
  nomination has designed intent, not just position counters. Use for
  "plan the arc", "map out the next phase", "sketch the phase/arc",
  "what's the shape of this stretch", "break the arc into phases",
  "design the next 10 chapters", starting a new arc/phase, or when
  direction feels shapeless. NOT for sketching a chapter
  (novel-sketcher), drafting (novel-writer), continuity/state tracking
  (novel-planner — it positions *within* these maps), premise or
  book-level design, or managed novel bibles.
---

# Novel Architect — the spans above the chapter

A serialized novel is a ladder of movements: the book contains
arcs (~a hundred chapters each) containing phases (~ten each)
containing chapters. The chapter skills know beats; the planner
knows position. This skill knows **shape** — it designs the three
maps nothing else writes: the book map, the arc skeleton, and the
phase map. Without them "slot 7" is a counter; with them it's
"the tightening descent that pays L-4 before the peak."

## Iron Law

```
A MAP IS A CONTRACT, NOT A WISH.
Every slot carries its loop assignment. Every field carries
where it came from — [input], [picked], or [assumed].
A map that can't tell a chapter what it owes is decoration.
```

Canon: `corpus/fiction-craft/arc-and-phase.md` — the slot
grammar, arc beats, movement axes, escalation law, promise
economics. Single-sourced — this skill cites it, never
redefines it.

## The two modes

| mode | produces | runs when |
|---|---|---|
| **book-mode** | `plans/book.md` (~1 page) | novel start (post-premise), arc close (re-check + next arc row), re-shape |
| **arc-mode** | `plans/arc.md` (~1 page) | novel start, arc close, re-shape |
| **phase-mode** | `plans/phase-NN.md` (~½ page) | phase close → next phase, or a fresh phase start |

Artifacts land in `novels/<slug>/plans/` — the architect owns
`plans/`; `novel-planner` owns `state.md`/`arc.md`/`log.md`
(position *within* the maps). **The architect never writes
position** — that's the boundary line.

## Step 0 — locate + read

Find the novel dir (`novels/<slug>/` — if none, the ask is
premise-level: name it, this skill designs shapes *inside* a
novel). Read, in order:

- `premise.md` — the book's promise (the spine's PRIMARY input:
  every arc answers to what the book swore the reader); the
  spec files (`specs/*.md`, `world-seed.md`) when present feed
  cast rows + world texture. Missing → derive `[assumed]` and
  list it in OPEN rows.
- `state.md` + `arc.md` — the constraint layer (open loops,
  promises owed, dormant entities, reader-state, position):
  the maps design *against the ledgers*. A map ignoring the
  ledger is the starved-loop landmine — every owed promise
  must land on a slot.
- `plans/book.md` — the destination layer (arc sequence,
  capital-P ledger, escalation budget): arc skeletons design
  *inside* it — the arc's role (ramp/valley) and its capital-P
  job come from here, not invented per-arc. Missing at novel
  start → book-mode is the ask, not arc-mode.

## Step 1 — elicit (only when the span is open)

When the shape isn't given, run ONE options wave — never a
questionnaire. Options must differ on the **movement axes**
(canon §3): the span-question · escalation shape · pay-vs-open
balance · register. For book-mode, options differ on the
**destination path** — how arcs divide the capital-P's beats,
arc count, ramp/valley roles. For arc-mode, also offer
**template** options from the canon shelf (refuge, infiltration,
heist, siege, uncovering — pinned to the concrete threads they'd
spend, worst-when shown). 3–5 options → kill/keep/mix → pick.
Marked recommendation, author decides; no author → default-pick
declared. Options collapsing to plot-summary variants = STOP.

## Step 2 — fill the contract

Per mode — cite, never redefine:

- **book-mode** → `references/book-map.md`: destination + arc
  sequence (per arc: question + capital-P job + declared role)
  · capital-P ledger (promise-beats: planted/due/runway) ·
  escalation budget · cast-through lines · fatigue record.
- **arc-mode** → `references/arc-skeleton.md`: arc question/
  spine · phase list (question + planned peak + entry→exit per
  phase) · escalation ladder · thread budget (arc-long vs
  phase loops) · midpoint shape · exit promise · cast rows.
- **phase-mode** → `references/phase-map.md`: phase question ·
  slot map (per slot: position-legal job + loop assignment +
  one-line intent) · peak slot + escalation check vs last
  phase · entry/exit states · promise schedule · setback slot ·
  rotation record.

Every field tagged `[input]` (author/state said it) /
`[picked]` (the options wave chose it) / `[assumed]` (the map
invented it — parked in OPEN rows for the author).

## Step 3 — the gate

First run `tools/legality.py <map> --state state.md` — its
slot-legality + coverage candidates are checked, not trusted;
the semantic checks (escalation axis, big-P question) stay
manual. Then check — each fail is a finding, not a silence:

- **escalation** — this peak costs more than the last phase's
  (stakes/scale/cost/intimacy/irreversibility — name the axis);
  softer = REGRESSION
- **setback** — ≥1 planned failure with cost, mid-to-late,
  different asset than the last, ideally self-caused
- **promise coverage** — every `due`/`overdue` promise in
  state lands on a slot; every held loop is touched, paid, or
  explicitly retired — never silently dropped
- **rotation** — the slot map doesn't repeat the last phase's
  type-spread; hooks rotate
- **slot-legality** — no eruption in slots 1–2, no comfort in
  6–8, no late new questions, the peak+hinge at the end
  (canon's never-column)
- **big-P/little-p** — the span has its own answerable question
  — a phase that only services the book's promise reads as
  filler
- **materials** — every slot's named entities/places/mechanics
  exist as a state row or a spec — missing ones get flagged
  `needs-spec` (with the slot they're needed by) and routed to
  `novel-entity`; a map staging scenes in undesigned places
  plans on sand
- **book-mode additions** — every arc row names a capital-P
  job (an arc with none is filler by design); the budget
  declares each arc's role *before* its skeleton designs peaks
  (undeclared dip = regression, declared valley = shape);
  every `book`-class loop in state.md cites a beat here or an
  exit-promise — orphaned book loops flag; destination stays
  answerable or the map re-shapes

## Step 4 — close

Write the map to `plans/`, hand position back to the planner
(it reads the map when briefs run). The report names: mode,
the contract fields filled, gate results, OPEN rows awaiting
the author, and what the map *forbids* (the never-rows are
the map's teeth).

## Anti-rationalization

| you think | reality |
|---|---|
| "the slots can stay loose, the chapters will figure it out" | a slot with no loop assignment is a counter — that's the stub this skill exists to replace |
| "escalation is vibes, just write 'bigger'" | name the axis — "costs more" is checkable, "bigger" is a wish |
| "the promise can wait another phase" | >6 ch silent = the reader writes it off — schedule it or retire it openly |
| "the map shouldn't forbid anything" | a map with no never-rows is a list of nice things — the grammar exists to be refused |

## Red flags

- a slot map with jobs but no loop assignments
- a phase plan opening new questions in slots 8–9
- a second phase-peak lower than the first — REGRESSION
- every `due` promise unscheduled at map-lock
- position counters written into plans/ — that's arc.md's job
- options differing on plot-costume, not movement axes

## Boundaries — who owns what

- **`novel-planner`** — living state, arc.md position,
  direction briefs (it *cites* these maps).
- **`novel-sketcher`** — the chapter contract (it receives
  slot assignments from the phase map).
- **`novel-writer`** — prose.
- **`novel-premise`** — the book-level *contract* (premise.md);
  book-mode designs the book-level *shape* inside it — never
  invents a new contract.
- **managed novel bibles** — the forge's arc/phase-planner
  pair owns that weight class.

## The close — plain language

Report simply: which map got designed, what it says the next
chapters must do, which loops get paid when, what it forbids,
and what's parked for the author to decide. The reader should
be able to write chapter 1 of the span without asking what
the shape is.
