---
domain: fiction-craft
topic: entity-design — the per-class minimum spec for designed
  entities: person, creature, place/building/scenery, ability/
  spell/structure, item, organization — at spec-tier (~½ page)
  depth; the shared procedure (options → contract → gate) and
  the universal gates (image test, earn-its-place, system-fit)
last-verified: 2026-11-24
sources:
  - forge creature-forge SKILL.md — T0-internal: kind-vs-
    specimen scope, sub-categories, silhouette+core-truth,
    wave dims
  - forge location-forge SKILL.md — T0-internal: depth gates
    (low/medium/full), scale ladder, the wave dims
  - forge ability-forge SKILL.md — T0-internal: the 9-wave
    ability spec + the structures variant + "the limit is
    where the story lives"
  - forge item-forge SKILL.md — T0-internal: type taxonomy,
    physical/history/significance dims, the history gap,
    system-check rule
  - forge org-forge SKILL.md — T0-internal: concept/ideology/
    membership/bases/strengths/resources/relations dims
coverage-manifest: [universal procedure, depth tiers, person
  (points to premise-design §10), creature spec, place spec,
  ability spec (incl. structures), item spec, org spec, the
  universal gates, delegation vs monolith]
boundary: premise/book level lives in premise-design.md; the
  person's full spec in premise-design §10 + the entity-spec
  template; world-rules in world-seed.md; this file owns
  entity classes BEYOND book-start scope — the mid-novel
  "design this thing" surface. Power-system economy design is
  out (forge weight class).
---

# Entity design — the per-class spec minimums

The procedure is identical across every entity class —
options wave → contract fill → gate — only the contract's
fields differ. Distilled from the forge's six per-type skills
into spec-tier (~½ page) minimums.

## 0. The shared procedure + universal gates

**Procedure (all classes):**
1. **Depth gate first** — low (seen once) / medium (recurring)
   / full (internals matter on-page). Depth is decided BEFORE
   design, never defaulted — a once-seen building doesn't earn
   a full spec.
2. **What's fixed** — the author's seed: "is there an image
   you can't let go of?" Options build around it.
3. **Options wave** — dims the seed didn't fix; options vary
   on load-bearing axes (function, mechanics, who-profits),
   never costume.
4. **Contract fill** — every field `[input|picked|assumed]`;
   `[assumed]` repeats in OPEN rows.
5. **The gate.**

**Universal gates:**
- **image test** — every reader pictures the same thing: a
  signature visual + concrete spec, never adjectives.
- **earn-its-place** — the entity fills a scene function;
  a spec feeding no scene is decoration.
- **system-fit** — anything powered must respect the world's
  cost model ("an artifact that ignores the system's economy
  is a canon break" — the forge's locked rule).

## 1. Person — points to premise-design §10

The entity-spec template (triangle, wound-origin, voice,
unsaid, dyads, image) already covers persons, incl. the
opposition's owed-gap block.

## 2. Creature — kind or specimen

**Scope first:** species *canon* (the kind — the reference
profile) vs individual *specimen* (a specific creature in a
scene — always diffed against its kind). Sub-category changes
the dims: race (culture/society) · beast (ecosystem/labor) ·
monster (threat-driven — what hunts you) · flora (gathered,
economic).

**Spec minimum:**
- silhouette + core truth — the one-line visual a reader
  recognizes instantly + the biological/construct fact
  everything follows from
- role in the world — ecosystem/order slot (apex, labor,
  border sentinel, fading elder, invasive)
- body — size/build/covering/within-kind variation
- temperament — default + range
- threat mechanics — what it does, at what strength, with
  cost/limit (powers route to the ability spec)
- power-system relation — how it touches the world's
  mechanics
- habitat/society/economics — as the plot needs
- scale of presence — one, a pack, a nation, a remnant

## 3. Place — building, scenery, settlement

**Depth gate:** low (visited once: approach + mood + function
+ the props a scene touches) · medium (recurring: layout +
rhythm + rules + keeper) · full (heist target/home base:
exhaustive internals).

**Spec minimum (medium tier):**
- the need — what scenes need from this place (the function
  it's FOR)
- scale + type — room/interior/building/shop/post/camp/ruin/
  district/wilderness/dungeon
- layout skeleton — approach + interior arrangement the
  camera needs
- function + rhythm — what happens here, who uses it, the
  daily cycle
- sensory profile — sound/smell/touch-air by time
- rules of the space — how it's used and guarded; what's
  forbidden
- who holds it — owner/keeper/staff/regulars (entity rows)
- the props that matter — named objects with states

## 4. Ability — spell, technique, powered structure

**Spec minimum (the 9 fields):**
- name + classification — skill/spell/technique/passive +
  its source/Path
- core effect — the one-line mechanic
- mechanics — exactly how it works, step by step ("moves
  quietly" fails — the HOW is the spec)
- cost — what using it spends; must match the system's
  locked cost model
- limits — range/duration/conditions/failure modes —
  **"the limit is where the story lives"**
- visual/sensory signature — the reader-facing render
- counterplay — what beats it; what it can't do
- progression path — stages/evolution/combo (if the system
  has one)
- provenance — taught/copied/granted/awakened

**Structures variant** (spawners, wards, function-buildings):
function · mechanics (inputs→process→output, rate) · power
source + upkeep · limits/throughput · physical form ·
control & access (who commands it, what if captured).

## 5. Item — objects that carry story weight

**Type first:** weapon / artifact / relic / key / document /
heirloom / tool / container / symbol / curse — the type sets
which dims matter.

**Spec minimum:**
- physical — appearance + condition + sensory + what people
  notice first
- history — who made it / the chain of custody / what it
  witnessed / **the gap in its history** (the period no one
  knows — mystery potential; the forge's deliberate
  blank)
- significance — practical + emotional + symbolic +
  political + narrative (which kind it is for this story)
- powers — if powered: mechanism + cost + counterplay, and
  the **system check** (must fit the locked cost model)
- who wants it — the conflict it creates
- story role + foreshadow potential — MacGuffin / Chekhov /
  symbol / catalyst

## 6. Organization — factions, guilds, orders

**Spec minimum:**
- concept — type + stated purpose AND real purpose + scale +
  how it touches the protagonist
- ideology — founding + core belief + status (rising/stable/
  declining/corrupt) + reputation-vs-reality
- membership — who joins and why + ranks + the power people
  (the leader / the REAL power / the changemaker)
- bases + footprint — where it holds ground
- strengths + weaknesses — what it's genuinely good at +
  where it fails + how it actually *works* day-to-day
- resources — funding model + assets + secrets + **the
  scarcity that shapes its choices**
- external relations — allies/enemies + standing where it
  operates

## 7. Design consequences for the entity skill

- One skill, ~6 typed spec templates; the trigger routes by
  class, the procedure is shared.
- Depth gates keep specs proportional — the forge's 370-line
  creature design is the full tier; our ~½-page spec is the
  medium tier by design.
- The delegation rule survives distillation: a spec naming a
  powered thing without the system check is an orphan; a
  spec naming a PERSON who matters gets the person template.
- Consumed by: planner (entity rows seeded `[spec]`),
  sketcher (scene materials), writer (signature visuals +
  tells).
