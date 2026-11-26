---
name: novel-entity
description: >
  Designs any single story entity at spec depth (~half page —
  enough for the writer to render it, not just name it): people,
  creatures/species, places/buildings/scenery, abilities/spells/
  powered structures, items/objects, organizations/factions.
  One shared procedure — depth gate, author's seed, options on
  load-bearing axes, the class contract, then the gates (image
  test, earn-its-place, system-fit). Use for "design a
  creature/character/place/spell/item/guild", "deepen this
  character", "what does the guild hall look like", "make the
  power work", "design the monster/weapon/faction", any
  mid-novel "design this thing". NOT for the book-level
  premise/contract (novel-premise — it owns book-start design
  incl. the MC/opposition/world specs), arc/phase shapes
  (novel-architect), continuity tracking (novel-planner),
  chapter sketches (novel-sketcher), or drafting (novel-writer).
---

# Novel Entity — design the thing

Mid-novel, the story keeps meeting things that need more than
a state row — a creature the next arc hunts, the guild hall
scenes will live in, the spell whose limits become the plot.
This skill designs them: one shared procedure, six class
contracts, three universal gates.

## Iron Law

```
A SPEC ANSWERS "HOW DOES IT MOVE", NOT "WHAT IS IT".
Every reader pictures the same thing; every powered thing
pays a named cost; every spec feeds a real scene function —
or it's decoration.
```

Canon: `corpus/fiction-craft/entity-design.md` — cite, never
redefine.

## Step 0 — classify + depth gate

Two decisions before design:

1. **Class** — person / creature / place / ability / item /
   org. The seam rules: produces an effect = ability ·
   carried object = item · a person inside an org = person ·
   a powered building = ability's structure variant.
2. **Depth** — low (seen once: signature + function + the
   props a scene touches) / medium (recurring: the full
   class contract) / full (heist targets, home bases:
   internals matter). Proportion is designed, never
   defaulted — a once-seen guard post doesn't earn a full
   spec.

## Step 1 — the seed

"What's fixed?" — the author's image/idea is the seed the
options build around. Read the novel's existing state +
world-seed — the spec must fit canon (species rules, cost
models, place names), never override it.

## Step 2 — options + fill

Dims the seed didn't fix get ONE options wave — options vary
on load-bearing axes (function, mechanics, who-profits),
never costume. Then fill the class contract — cite the
template:

- `references/person.md` — triangle, wound, voice, unsaid,
  dyads, image
- `references/creature.md` — kind-vs-specimen, silhouette +
  core truth, threat mechanics, ecosystem slot
- `references/place.md` — the need, layout skeleton, rhythm,
  sensory profile, rules-of-the-space, who holds it
- `references/ability.md` — the 9 fields: mechanics
  step-by-step, cost, limits (where the story lives),
  signature, counterplay + structures variant
- `references/item.md` — type, physical, chain of custody,
  the history gap, significance, who wants it
- `references/org.md` — stated-vs-real purpose, the power
  people, the shaping scarcity, relations

Every field `[input|picked|assumed]`; `[assumed]` → OPEN rows.

## Step 3 — the gates (all three, every spec)

First run `tools/validate_spec.py` on the spec — contract shape
(missing fields, untagged rows, absent OPEN rows) is mechanical;
the three gates stay judgment:

- **image test** — could two readers draw the same thing?
  signature visual + concrete spec, never adjectives
- **earn-its-place** — the spec names the scene-function it
  serves; no function → question the spec before designing
- **system-fit** — anything powered must respect the
  world's locked cost model; a spec that ignores it is a
  canon break, flagged not shipped

## Step 4 — close

Spec lands at `novels/<slug>/specs/<entity>.md`; the planner
seeds the entity row `[spec]`-cited. Report: class, depth,
what it is in one image, the gates' results, OPEN rows.

## Anti-rationalization

| you think | reality |
|---|---|
| "every depth is medium" | the depth gate exists because authors over-spec — a once-seen alley doesn't need a keeper's psychology |
| "the cost can be added later" | an ability without a cost has no limits; a spec without limits generates no plot |
| "it'll obviously be a creature" | the class decides the contract — "the guild's hound" could be creature, place-prop, or org-symbol; pick the class the scene needs |
| "the image is clear in my head" | the test isn't your head — it's two readers drawing the same thing |

## Red flags

- a spec with no signature visual
- a powered thing with no cost row
- a full spec for a one-scene entity
- a creature spec describing a species when the scene needs
  a specimen (or reverse)
- "it works like X from that other book" — the system-fit
  check decides, not the borrowed logic

## Boundaries

- `novel-premise` — book-start: premise.md + the MC/opp/
  world specs (those specs are premise-shaped; cite
  `references/person.md` via premise-mode, this skill owns
  the template + every person spec after book start)
- `novel-architect` — spans; its cast rows flag entities
  needing specs
- `novel-planner` — tracks entities as rows; specs are the
  depth layer rows cite
- `novel-sketcher` / `novel-writer` — consume specs

## The close — plain language

Report: what got designed, which class, how deep, the one-
line image, what it costs or who it bleeds, what's parked
for the author.
