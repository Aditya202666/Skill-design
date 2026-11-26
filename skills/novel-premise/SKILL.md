---
name: novel-premise
description: >
  Designs a serialized light novel at book level — turns a bare
  idea into the premise contract (the conflict engine, series
  promise, capital-P with destination, MC engine, register,
  premortem) plus spec-depth designs for the MC, the opposition's
  face, and the world (~half page each — enough for the writer to
  draft people, not labels). Also deepens any single entity to
  spec-depth when a walk-on earns it mid-novel. Verdicts the
  premise honestly: LOCKS / MEND-FIRST / RETHINK. Use for "design
  my novel", "is this idea a book", "start a new novel", "design
  the MC/world/antagonist", "premise check", "what should this
  story be". NOT for deepening entities mid-novel (novel-entity
  owns every spec after book start), arc/phase shapes
  (novel-architect), continuity tracking (novel-planner), chapter
  sketches (novel-sketcher), drafting (novel-writer), or managed
  novel bibles.
---

# Novel Premise — the book level

Everything downstream designs *inside* the premise: the arc
skeleton answers to it, the phase map serves it, the chapter
delivers on it. A thin premise starves the whole ladder — and
premise is where books get least scrutiny: chapters get hostile
checks; the decision that sets the book's ceiling gets "generate
3 options, pick one." This skill is the correction: design the
book honestly, then gate it on the six axes.

## Iron Law

```
NO ENGINE, NO BOOK.
The premise must generate conflict forever — a machinery, a job,
a scarcity — or it is a hook wearing a book's clothes. Name what
opposes the MC structurally, what engaging costs, and why it
can't be solved once. A queue of invented antagonists = THIN.
```

Canon: `corpus/fiction-craft/premise-design.md` — cite it,
never redefine it.

## The two modes

| mode | produces | when |
|---|---|---|
| **premise-mode** | `premise.md` + `mc-spec.md` + `opp-spec.md` + `world-seed.md` + entity rows | new novel / redesign |

Entity deepening after book start routes to `novel-entity`
(person is one of its classes; the spec template lives at
`novel-entity/references/person.md`).

Artifacts land in `novels/<slug>/` — premise.md at the root,
specs in `specs/` or the seed sheet.

## Step 0 — the idea + what's fixed

Take the bare input verbatim. Ask what's locked — "is there an
image you can't let go of?" Classify: bare hook (one line),
directed (notes with shape), or re-design (existing book).

## Step 1 — elicit (bare inputs, ≤1 round)

Options vary on the **premise axes**, never costume:
**engine family** (system / mystery / vocation / bond / siege /
revenge — the strongest serial engines are JOBS: the work itself
meets the opposition) · **capital-P shape** (who-did / what-is /
can-they) · **MC's lie** (the rule she lives by that the book
prices) · **register chords**. 3–5 seeds → kill/keep/mix →
marked recommendation → author picks. No author → default-pick
declared. Options collapsing to plot-summaries = STOP.

## Step 2 — fill the contracts

- `references/premise-contract.md` — the 10 fields
- `novel-entity/references/person.md` — the shared spec
  template: MC + opposition (opp's motivation = the owed-gap;
  systemic faces allowed — "the engine's face" may be
  machinery)
- `references/world-seed.md` — ~½ page: central pressure +
  institutions + rules carrying who-profits/who-bleeds
- seed-sheet entity rows — everyone else, 1–2 lines

Every field `[input|picked|assumed]`; `[assumed]` repeats in
OPEN rows. The MC and the engine shape each other — fill
them together, not sequentially.

## Step 3 — the gate (six axes)

| axis | the question |
|---|---|
| conflict economics | does it *generate* opposition forever? |
| MC longevity | does lie→want→need outlast ~100 arcs? |
| differentiation | vs actual comps — what does this promise that the shelf doesn't? |
| register | ≥3 honest chords, or one voice wearing hats? |
| destination | a bingeable capital-P that could *answer*, not "more levels"? |
| premortem | three deaths at ch.50/300/800 as concrete narratives? |

Verdicts: **LOCKS** (all pass) · **MEND-FIRST** (thin rows
named with routes — re-gate the delta) · **RETHINK** (no
engine / wrong verdict — return with evidence + alternates).
Honesty rule: this gate runs in the context that designed the
premise — mark verdicts `self-audited`; a hostile fresh-eyes
premise-gate is the heavier tier if the author wants it.

## Step 4 — close

The files land; the planner seeds `[premise]` rows from them;
the architect designs arc 1 against premise.md. Report: the
verdict, the engine in one sentence, the MC's lie, the three
deaths, and every OPEN row parked for the author.

## Anti-rationalization

| you think | reality |
|---|---|
| "the hook is strong, the engine will emerge" | a hook is a door; the engine is the house — chapters 30+ live in it |
| "the MC can grow into a person" | growth needs a starting lie — a person with no wrong rule has nowhere to travel from |
| "the world can be detailed later" | the rules the ENGINE runs on can't wait — a filing must already do something |
| "it's not generic, it's classic" | classic names the tradition; GENERIC names the default being worn — the gate wants the difference |
| "the premise gate is my own opinion" | it is — self-audited is the honest label, not a defect |

## Red flags

- a premise row with no backing spec/seed row (a wish)
- a spec row feeding no premise field (decoration)
- "the opposition gets stronger" — treadmill, not engine
- an antagonist with no owed-gap — a cartoon
- a world-rule with no profit/bleed — lore, not machinery
- MEND-FIRST shipped as LOCKS — self-audit's favorite lie

## Boundaries

- `novel-architect` — consumes premise.md; designs spans inside it
- `novel-planner` — seeds `[premise]` rows at init; owns state
- `novel-sketcher` / `novel-writer` — chapter scale
- **deep person/world machinery** — forge weight class; the
  ~½-page spec is the ceiling here
- **premise-gate hostile audit** — named heavier tier

## The close — plain language

Report: what book this became, what opposes her forever, what
she's wrong about, what kills it at ch.50/300/800, the verdict —
and what got parked for the author to rule on.
