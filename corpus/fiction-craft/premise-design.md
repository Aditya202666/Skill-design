---
domain: fiction-craft
topic: premise-design — the book level: what a serialized
  novel's premise must carry for 500+ chapters — the conflict
  engine, the series promise, the MC engine's longevity, the
  capital-P destination, register longevity, differentiation,
  the premortem, and the audit axes that gate a premise before
  it commits canon
last-verified: 2026-11-24
sources:
  - forge design-gate SKILL.md — T0-internal: the six premise-
    audit axes (conflict economics, MC engine longevity,
    promise differentiation, register longevity, series
    destination, premortem) + verdict classes
  - forge blurb-forge SKILL.md — T0-internal: the blurb IS the
    promise (the north star every chapter delivers or breaks);
    "the engine is what the blurb sells"; five-beat promise
    spine; angle-divergence discipline
  - forge series-planner SKILL.md — T0-internal: the four
    series-scale engines (series-question, stakes ladder, cast
    engine, payoff ledger); "same but bigger" = STOP
  - narrative/serial-craft.md §1 — T0-internal: chapter-1
    contract, blurb arithmetic (every ~5 ch one beat delivers
    the advertised promise)
  - Sanderson promises doctrine — T0 (via serial-craft):
    promise/progress/payoff; capital-P vs little-p
coverage-manifest: [the engine test (conflict economics), the
  promise statement (what the blurb sells), MC engine
  longevity (lie→want→need across ~100 arcs), capital-P with
  destination vs treadmill, register longevity (≥3 chords),
  differentiation (vs corpus, not genre-in-abstract), the
  premortem (three deaths), the premise.md minimal contract,
  verdict classes, the four series engines, generation
  discipline (angle-divergence)]
boundary: arc/phase shapes live in arc-and-phase.md; chapter
  machinery in sketch-design; state in state-and-canon; this
  file owns the BOOK level only — the input everything below
  designs against. §10 covers the SEED layer (the minimum
  cast/world that makes premise fields rateable); deep
  person/world machinery stays a named extension lane.

---

# Premise design — the book level

Every tier below designs *inside* the premise: the arc skeleton
answers to it, the phase map serves it, the chapter delivers on
it. A premise that's thin upstream starves everything
downstream — the forge's own diagnosis: "the pipeline gates
prose hard and premise never; the decision that determines
whether the book is worth a thousand chapters gets 'generate 3
options, pick one.'"

## 1. The engine — the load-bearing row

**Conflict economics** (the forge's first audit axis): does the
premise *generate* recurring conflict for free, or must every
chapter manufacture it? The engine names three things:

- **what structurally opposes the MC forever** — a system, a
  scarcity, a role, a knowledge-gap — not a villain-of-the-arc
- **what it costs to engage** — engagement isn't free; the
  price is the chapter supply
- **why it can't be solved once** — the loop is renewable:
  solve a delivery, another route exists; expose a guild, the
  ledger deepens

**The tell:** a premise whose opposition is a queue of invented
antagonists = THIN. A premise where *the world itself* produces
opposition = an engine. "Every delivery is a story" is an
engine; "she fights stronger enemies" is a treadmill.

Engine families (the blurb's menu): system (progression/craft),
revenge/debt, mystery/uncovering, relationship/bond, survival/
siege, vocation (the job itself generates: courier, doctor,
detective — the strongest serial engines are jobs).

## 2. The series promise — what every chapter owes

The blurb IS the promise — the north star every chapter
delivers on or breaks (blurb-forge doctrine). Form: the
five-beat spine — hook → setup (MC in a clause) → disruption
(pivot) → stakes → kicker open loop. The **engine is what the
promise sells** — a promise and an engine that disagree means
the wrong book gets written.

Blurb arithmetic (serial-craft): every ~5 chapters, ≥1 beat
must deliver on the advertised promise — 2+ off-promise
chapters straight = drift flag. The premise's promise is the
check the whole ledger answers to.

## 3. The MC engine — does the person sustain the book

**lie → want → need** across ~100 arcs: the wound that
motivates must outlast healing. The audit question: walk the
ladder — which rung exhausts first? A wound that heals by
arc 3 with no successor-lie = a book that ends early. The MC's
*job* must also carry the engine — the best serial MCs hold a
position that structurally meets the world's opposition (the
courier meets every letter).

## 4. The capital-P — destination, not treadmill

The series-question — the thing readers binge for — needs a
**destination** (an answer that could land) not "more levels."
Progression-numbers-only pull = treadmill. The audit: name the
chapter-range where the question dies unanswered if pacing
fails. Big-P stays open across the book; every arc/phase/
chapter carries its own little-p inside it (Sanderson via
serial-craft §5).

## 5. Register longevity + differentiation

- **Register:** can the pinned voice survive ~1M words? ≥3
  honest chords (dread/tenderness/comedy/wonder) or one voice
  wearing hats? A single-chord register deadens by arc 2.
- **Differentiation:** what does this book promise that the
  shelf doesn't already deliver? Argued against actual
  comparable titles, not genre-in-abstract — GENERIC verdicts
  name the mediocre default being worn.

## 6. The premortem — three deaths

Write the three ways THIS book dies — at ~ch.50, ~ch.300,
~ch.800 — as concrete failure narratives, not generic risks
("readers get bored" isn't a death). The distances matter:
ch.50 = the engine starves or the MC has no spine; ch.300 =
midpoint sag, threads unresolved, register worn; ch.800 =
the destination recedes or the world can't grow.

## 7. The minimal `premise.md` contract

```
# premise — <novel>
one-line: <the hook sentence>
engine: <what generates conflict forever — the structural
  opposition + its cost + why it can't be solved once>
series promise: <what the book swears to deliver — the
  five-beat shape>
capital-P: <the series-question + its destination>
MC engine: <lie → want → need + the job that meets the
  opposition + the successor-lie when the first heals>
register: <the chords it runs — ≥3>
genre contract: <what the reader is owed by genre>
differentiation: <what this promises that comps don't>
premortem: <ch.50 / ch.300 / ch.800 deaths>
length/shape: <target scale + arc count estimate>
```

Every field carries provenance. A premise with a THIN engine
row gets fixed there — not discovered at ch.200.

## 8. Verdict classes (the audit output)

- **LOCKS** — every axis holds; canon commits.
- **MEND-FIRST** — thin rows named with routes; re-gate the
  delta.
- **RETHINK** — no conflict engine or a wrong verdict; the
  design returns with evidence + alternatives.

## 9. Design consequences for our tier

- The premise skill's gate = the six axes, compressed:
  engine economics · MC longevity · differentiation ·
  register chords · destination vs treadmill · premortem.
- Its generation discipline: options vary on the *premise
  axes* (engine family, capital-P shape, MC's lie, register),
  never on costume.
- `premise.md` is the PRIMARY input to `novel-architect`
  (already reads it); seeded `[premise]` rows feed the
  planner's init; the series promise is what the planner's
  blurb-arithmetic checks against.
- The audit is hostile by construction — whoever generated
  the premise doesn't grade it (the forge's never-self-grade
  rule; our version: the fresh-eyes check at premise scale).

## 10. The seed layer — what makes a premise rateable

A premise can't be audited against an empty cast — the six
axes need an MC to walk the longevity ladder, an opposition to
test the engine, world-rules to price the promise. The seed
sheet is the minimum each field needs. Sources: forge
character-forge / world-forge / antagonist-forge /
character-growth.md (all T0-internal).

**The MC row** — what the seed needs, distilled from the
character-forge wave structure:

- **the conflict triangle** — want / need / fear: what they
  pursue, what the book says they actually need, what they'll
  avoid at cost. The triangle IS the person at seed depth.
- **the hook** — the one thing that makes them readable
  (character-forge's Wave-1 deliverable).
- **the job** — the position that meets the engine's
  opposition structurally (courier, warden, apprentice).
- **the lie's first shape** — the rule they live by that the
  book will price (the growth-ladder's Setup-stage fuel).
- **one image** — the signature visual (the forge's image
  test: every reader pictures the same person).

**The opposition row** — the engine's face (antagonist-forge
distilled):

- **systemic vs named** — the engine's opposition can be a
  machinery (the Registry's filing system) or a person (a
  rival claimant); the strongest serials carry BOTH — the
  system generates the steady conflict, the face personalizes
  it. A seed with only a face runs out by arc 2.
- **the motivation as a gap** — relative deprivation: what
  they have vs what they feel owed (promised / had-then-lost /
  see-others-holding). The "reasonable point" is the named
  gap — an antagonist without one is a cartoon.
- **methods + resources** — how they move (paperwork, force,
  rumor) and what they hold (institution, money, information).
- **the point of no return** — the moment the relationship
  changes permanently (the seed names it; the plot earns it).
- Mirror-type noted: same goals as the MC, different methods
  — the most compelling opposition shape.

**World-rules rows** — 3–5 mechanics that run the engine
(world-forge distilled):

- **the difference axis** — each rule names what's different
  from baseline AND *who profits / who bleeds* under it —
  "the loser-side is where plot lives" (world-forge's rule).
- **inventory before design** — the forge's discipline: a
  world is parts that BECOME a thesis, not a thesis with
  props. Seed rule: the rules listed must be ones the engine
  needs — a world-rule with no conflict yield is decoration.
- **mechanics that price threats** — per the intake rule:
  a rule carrying the story's threat gets its *how* on the
  page (dead-mail filing = deliverable to last address); the
  *why* can stay mysterious.

**The growth-ladder seed** — where the person travels
(character-growth.md distilled):

- The six stages: **Setup** (the lie works) → **Pressure**
  (its cost appears) → **Crack** (a real loss the lie caused)
  → **Crisis** (forced choice) → **Transformation** (the new
  rule made flesh) → **New Normal** (tested for keeps).
- The seed maps roughly which stages the book aims for —
  a wound exhausting at arc 3 without a successor-lie = the
  MC-longevity THIN verdict.
- Stage law: transitions move on *evidence*, never time —
  cost first, change second; the seed just names the
  direction, the chapters earn it.
- Three lanes: character-direction (lie/truth) · emotion ·
  knowledge — capability/progression is NOT growth (a
  separate budget; best chapters spend both).

**First entities** — 2–4 rows the opening needs (the seed's
cast beyond MC/opposition: the ally, the institution, the
place) — entity-row format (one line each; depth accrues by
recurring, per state-and-canon).

**The seed sheet's sufficiency test:** every premise row
names which seed rows it depends on — a premise field with no
backing seed is a wish; a seed row feeding no premise field
is decoration.
