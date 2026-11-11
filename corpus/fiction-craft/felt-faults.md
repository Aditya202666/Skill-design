---
domain: fiction-craft
topic: felt-faults — the reader-felt defect taxonomy: texture-level
  fault classes, their psychological mechanisms (automatization and
  the foregrounding economy), on-page signatures, and hunt postures
last-verified: 2026-11-22
sources:
  - Shklovsky, "Art as Technique" (Iskusstvo kak priyom), 1917 — T0
    (automatization: "we do not see the walls of our room"; art as
    de-automatization of perception, "to make the stone stony")
  - Mukařovský, "Standard Language and Poetic Language", 1932 —
    T0 (foregrounding = deautomatization by violating the standard's
    norm; foregrounding needs a stable automatized BACKGROUND and is
    hierarchically organized)
  - Miall & Kuiken, "Foregrounding, defamiliarization, and affect:
    Response to literary stories", Poetics 22, 1994 — T0 (measured:
    foregrounded segments → longer reading time + affect, independent
    of literary competence)
  - van Peer, "Stylistics and Psychology", 1986 — T0 (the parallel
    empirical program)
  - Gardner, "The Art of Fiction" — T0 craft (the frigidity test:
    overwriting compensates for under-event)
  - Nell 1988 / Gerrig 1993 — T0, already in corpus
    (reader-measurement.md §5: skim/abandon behaviors, transportation
    exits)
  - Reber et al. 2004 — T0, already in corpus (line-coherence.md §1:
    fluency → judged quality)
  - Le Guin motif test, Provost monotony, Fowler elegant-variation —
    craft canon already in reference-library line-craft.md §4
  - internal primaries: webnovel-forge-2 ch-001 author's felt verdicts
    (60 → 70–75 → "stupid/jumpy"), receipt + span maps in
    work/line-coherence/ and work/felt-faults/ — T0-internal
coverage-manifest: [the three fault layers map, the automatization
  mechanism, the foregrounding economy + its inverted-U, the
  felt-fault class table F-1…F-12 with signatures and hunt postures,
  the foreground-needs-background adjudication, detector posture
  split (cold-scan / semi-mechanical / mechanical), the span-not-
  verdict reporting rule]
boundary: TEXTURE/felt classes only — referent/page-state faults
  live in cohesion-classes.md (C-1…C-13); line-level cognitive-load
  and referent rules in line-energy.md (LE-1…LE-C19); plan/spine
  faults in design/editorial-diagnosis.md; topical continuity in
  fiction-craft/line-coherence.md; judge reliability in
  agent-ops/judge-canon.md. Does NOT cover scene/global structure —
  this file owns the ~sentence-to-paragraph felt surface only.
---

# Felt-faults — the texture-level defect taxonomy

The engine's instruments distinguish three fault layers. This file
owns the third's missing vocabulary — the faults a reader *feels*
without ever being confused:

| layer | question | existing owner |
|---|---|---|
| referent | does the page support every reference? | C-1…C-13, LE-9…LE-13 |
| mechanical | does the text violate countable rules? | check.sh, LE-1…LE-8 |
| **felt** | does the texture sustain or exit immersion? | **this file's classes** |

## 1. The root mechanism — automatization vs. the foregrounding economy

Shklovsky (1917): repeated perception automatizes — "we do not see
the walls of our room"; art's job is de-automatizing perception.
Mukařovský (1932) adds the economics: foregrounding (an esthetically
marked departure) works ONLY against a stable automatized
background, and the two are hierarchically organized — one
"dominant" device leads, the rest subordinate. Miall & Kuiken (1994)
measured it: foregrounded segments take longer to read and carry
more affect — foregrounding is real, and it is spent.

**The two failure directions (every felt fault is one of these):**

- **Under-foregrounded** — the text automatizes: sameness, flat
  temperature, stock phrases, predictable shapes. Reader: skims,
  deadness, "nothing happens."
- **Over-foregrounded** — every line departs from the norm: aphorism
  per paragraph, metaphor per breath, every beat performing. The
  departures stop reading as marked and become the new automatized
  background — **foregrounding without background = nothing
  foregrounded.** Reader: "it's trying too hard," "feels stupid,"
  polish that reads as performance. This is the ch-001 complaint's
  second half — and it is NOT the inverse of sameness; a text can
  fail both ways at once (same scaffold performing every paragraph).

## 2. The class table — F-1…F-12

Hunt postures: **scan** = cold-reader window hunt · **semi** =
cold-reader flags, mechanically corroborable · **mech** = check.sh-
able.

| ID | class | signature a checker hunts | mechanism / hunt |
|---|---|---|---|
| F-1 | SINGLE-TEMPERATURE | one affect color sustained across a span with no earned shift | automatization · scan (owned: sameness) |
| F-2 | FOREGROUND-MONOCULTURE | ≥~70% (TUNE) of a scene's narration paragraphs end on a deliberate kicker/aphorism — every ¶ performs a landing | no background → no foreground · semi (count ¶-final marked lines) |
| F-3 | VEHICLE-DENSITY | >1 metaphor/simile in a sentence, or vehicles recurring across adjacent sentences without earning (distinct from C-13's topic-churn — the entities need not take theme slots) | import cost compounds; each vehicle is a small foreground spend · scan |
| F-4 | UNDER-ANCHORED APHORISM | a gnomic/quotable line whose contrast or referent isn't recoverable from the page within the ¶ ("the other way to die" — other than what?) | the kicker spends foreground the page never banked · scan — quote the unresolvable anchor |
| F-5 | SYNTAX-TANGLE | genitive piles ("a whole life's worth of back-row seats"), stacked causals ("because X… and because when Y"), constructions the reader must re-parse to time-map | parse-tax without payoff — fused-payload family · scan (P5 won't catch it: every referent resolves) |
| F-6 | POV-ECHO | the same event rendered on both sides of a POV-switch fence with information overlap (the second telling adds stance only) | dead cost — the reader already owns the event · scan |
| F-7 | MOTIF-DRIFT-TO-TIC | a deliberate motif crossing from charged to mechanical — per-instance test: does this occurrence add charge or just repeat? (Le Guin's test, operationalized) | motif automatizes by repetition · semi (count + charge-check) |
| F-8 | META-LEAK | engine/artifact plumbing inside reader-facing text — `<!-- LOADED -->` headers, bookkeeping comments, scaffolding markers, unconverted fences | pulls the reader out of the fiction entirely · **mech** (regex) |
| F-9 | DEAD-BAND | a span the reader reports skimming | automatization · scan (owned) |
| F-10 | PROMISED-NOT-FELT | page declares an emotion the rendering never delivers | identification failure · scan (owned) |
| F-11 | GENRE-STOCK | a beat the corpus owns already — stock, not escaped | automatization via convention · scan (owned: genre-stock) |
| F-12 | FRIGIDITY / CLEVERNESS-SIGNALING | prose performing itself — ornament density above the scene's earning (Gardner: overwriting compensates for under-event) | the parent class of F-2/F-3: when a span flags ≥2 of them, name F-12 as the diagnosis · scan |

## 3. The adjudication rules (keep this file off the write-target)

1. **Foreground needs background.** A flagged monoculture does NOT
   mean "delete every kicker" — the fix is variance: most paragraphs
   land functionally, kickers spent where the beat earns. A scan
   that reports "too few marked lines" is out of construct — that's
   sameness (F-1), not this file's concern.
2. **Findings are spans, not verdicts.** Same posture as every other
   instrument: the window reports "these ¶-final lines," the author
   rules. Density thresholds are TUNE per novel corpus — a clipped
   register's kicker rate and a braided register's differ.
3. **Classes stack.** One line can be F-3 + F-4 + F-5 simultaneously
   (ch-001 L33 is exactly this); the finding names each class, the
   triage names ONE diagnosis (usually F-12 — the scene under-earns
   its ornament).
4. **The motif test is per-instance.** Motif-vs-tic is decided on
   added charge per occurrence, never on counts alone — "freight"
   landing differently in Renner's mouth is legal motif; the same
   landing four times is drift.

## 4. Why the window needed a vocabulary (the engine evidence)

Every author felt-verdict so far arrived as a NEW unnamed class:
uniform temperature (run-1, 60) → comprehension tax (run-2, 70–75)
→ topical churn (ch-001 "jumpy") → foreground-monoculture (ch-001
"stupid"). An enumerated scan list can only find what it names —
the felt layer without a class vocabulary re-discovers faults at
author cost. The table above is the vocabulary; it will keep
growing — the append rule is the same as the C-classes'.

## 5. Honest limits

- Felt classes are noisier to annotate than referent classes —
  "performs a landing" and "gnomic" are judgment calls. Bench at
  span-level agreement; TUNE thresholds per corpus.
- Cleverness is partly register-defined — a lyric register's legal
  ornament is a clipped register's F-3. The novel's checker-config
  owns every density verdict.
- The canon is literary-fiction-first (Shklovsky/Mukařovský/
  Miall-Kuiken); webserial foregrounding norms (do serial readers
  tolerate/expect denser ornament?) are unmeasured — internal
  evidence only, marked as such.
