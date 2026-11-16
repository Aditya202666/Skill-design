---
domain: fiction-craft
topic: attention-emotion — the reader's attention economy and the
  emotion-generation machinery at chapter scale: what holds a reading
  session together, where attention is won and lost, and how the page
  manufactures felt experience rather than declaring it
last-verified: 2026-11-24
sources:
  - Schooler, Reichle & Halpern, "Zoning out while reading", 2004 —
    T0 (probe/self-caught mind-wandering during reading; ~20–40% of
    reading time across paradigms; readers often caught unaware;
    wandering → comprehension deficits, local AND model-level)
  - Smallwood & Schooler, "The Science of Mind Wandering", Annual
    Review of Psychology 66, 2015 — T0 (the consolidated review;
    meta-awareness gap — the mind wanders without noticing)
  - Reichle, Reineberg & Schooler, "Eye Movements During Mindless
    Reading", Psychological Science 21(9), 2010 — T0 (eyes keep
    moving while comprehension is off — a skim looks like a read)
  - Zacks, Speer, Swallow, Braver & Reynolds, "Human brain activity
    time-locked to perceptual event boundaries", Nature Neuroscience
    2007; Speer, Reynolds, Swallow & Zacks, "Reading stories
    activates neural representations of visual and motor
    experiences", Psychological Science 20(8), 2009 — T0 (event
    segmentation: readers chunk narrative at event boundaries;
    boundaries = model-update points where processing spikes)
  - Berlyne, "Aesthetics and Psychobiology", 1971 — T0 canon (the
    inverted-U: arousal/attention peaks at moderate novelty —
    too predictable bores, too unpredictable overwhelms)
  - Oatley & Johnson-Laird, "Towards a Cognitive Theory of
    Emotions", Cognition and Emotion 1(1), 1987 — T0 (emotions are
    signals at plan junctures — they fire where the evaluation of
    a goal's success CHANGES; the mechanism under "feel nothing")
  - Oatley, "A taxonomy of the emotions of literary response and a
    theory of identification", Poetics 22, 1994 — T0, already in
    corpus (reader-measurement.md §5 cite — deepened here: the
    reader runs the character's plan, not the character's label)
  - Mar & Oatley, "The Function of Fiction is the Abstraction and
    Simulation of Social Experience", Perspectives on Psychological
    Science 3(3), 2008 — T0 (fiction as social simulation — with a
    boundary caveat on downstream empathy-transfer claims)
  - Green & Brock, "The role of transportation in the
    persuasiveness of public narratives", JPSP 79(5), 2000 — T0,
    already cited internally (transportation is a state entered and
    EXITED; immersion forgives small faults, not structural ones)
  - Reagan, Mitchell, Kiley, Danforth & Dodds, "The emotional arcs
    of stories are dominated by six basic shapes", EPJ Data
    Science 5, 2016 — T0 (six arcs; most-downloaded: Icarus,
    Oedipus, two sequential Man-in-a-hole — variation, not
    monotonic rise)
  - Csikszentmihalyi, "Flow", 1990 — T0 canon (challenge ≈ skill →
    sustained absorbed attention; parsing difficulty above
    automaticity spends the attention the story needs)
  - Kahneman peak-end — T0, already in corpus
    (psychology/perception-cognition-emotion.md §3: remembered
    experience = peak + end)
  - Nell 1988 / Gerrig 1993 / Loewenstein 1994 / Brewer &
    Lichtenstein 1982 / Zwaan & Radvansky 1998 — T0, already in
    corpus (reader-measurement.md — cited, not re-derived)
  - v1 internal primaries: webnovel-forge engagement-rnd 01/02/06/07
    /08 (author 60→70–75 delta; pull-vs-comprehension instrument
    split; packaged-emotion AI-tell; turning-point mis-placement
    +40% on declaration) — T0-internal
  - reference-library/story-craft/pacing-and-tempo.md (six-register
    coverage table, tension-release cadence, cliff rotation) +
    prose-craft/line-energy.md (LE-28 show/tell selection) — the
    applied banks this file grounds — T0-internal
coverage-manifest: [mind-wandering rate + meta-awareness gap → the
  re-earning rule, the three attention budgets (session / chapter /
  serial-return), event boundaries as attention-update slots,
  prediction-error as the attention driver + the moderate-surprisal
  band, emotion = goal-juncture appraisal → the legible-want law,
  identification as plan-simulation (not label-reading), the
  empathy-transfer boundary caveat, peak-end at chapter scale, the
  six-arc evidence for valence shape, hedonic contrast / the rest
  beat earns the spike, the sympathy engine, packaged-emotion fault
  signature]
boundary: MECHANISMS at reader/session/chapter scale — the applied
  cadence tables (register coverage, payout droughts, cliff
  rotation) live in reference-library/story-craft/pacing-and-tempo;
  the measuring instruments (P1–P5 probes, felt window) live in
  reader-measurement.md; sentence-level flow lives in
  line-coherence.md + easy-language.md; premise-level emotional
  economics in premise-design.md. Does NOT cover real-world empathy
  transfer from fiction (contested — Panero et al. 2016 failed the
  Kidd & Castano replication; the in-fiction simulation claim is
  safe, the downstream life-effects claim is not load-bearing),
  platform-specific retention data (thin — T1 marks kept), or
  clinical emotion science.
---

# Attention-emotion — what a chapter is actually made of

A chapter's deliverable is not events; it is a reader who kept
attending and felt something while doing it. Attention and emotion
are the two currencies; every craft rule prices in one of them.
This file is the mechanism layer: what attention is made of during
sustained reading, and what emotion is made of when the reader
runs a character's plan.

## Part I — ATTENTION

## 1. The reader's mind wanders 20–40% of the time — attention is rented, never owned

Schooler, Reichle & Halpern (2004): during ordinary reading,
minds wander **~20–40% of the time** (probe + self-caught combined).
Two findings make this a craft law, not a curiosity:

- **No meta-awareness** — readers are often caught wandering before
  they notice it themselves (Smallwood & Schooler 2015). A reader
  who has mentally left does not know they left.
- **The eyes keep reading** (Reichle et al. 2010, eye-tracking) —
  mindless reading looks like reading. The session can die while
  appearing alive.

**The re-earning rule:** attention is not captured once at the
hook and owned thereafter; it lapses continuously and must be
re-earned *per reading window*. The applied form: every ~250-word
window owes the reader a live loop — an open question, an
unresolved friction, a clock, an off-detail (the forge
reader-model's window rule; probe-verified via the question-ledger:
a window the cold reader can't name a question for is a dead zone).
Comprehension cost is the second leak: wandering correlates with
worse model-building *and* local recall — a reader paying parse-tax
is a reader with less budget left for the story (→ easy-language.md).

## 2. The three attention budgets — session, chapter, serial-return

Attention economics run at three nested scales; each has its own
decision point:

| budget | the decision the reader makes | where the chapter earns it |
|---|---|---|
| **session** | "keep reading right now" — continuous, silent, per window | every ~250w window holds a live loop; parsing is cheap enough that attention flows to the model, not the words |
| **chapter** | "was this chapter worth it" — judged at close | ≥1 priced change + one delivered spike (the chapter's peak) + an answered question that opened this chapter |
| **serial-return** | "open the next chapter later" — decided at the LAST lines | the exit-state: ≥1 loop held open and marked — Zeigarnik does the carrying between sessions (cliffhanger studies, Media Psych 2024: unresolved endings raise want-next WITHOUT lowering enjoyment — pull and pleasure are different ledgers) |

The return decision is made at the ending and *acted on hours
later* — a chapter that closes every loop is a chapter that asks
the reader to decide whether to return cold, with no carried
question doing the work.

## 3. Event boundaries are the attention-update slots

Zacks et al. (2007, fMRI) + Speer et al. (2009): readers segment
continuous narrative into events and their brains *update the
situation model at boundaries* — processing spikes at temporal,
spatial, and causal shifts, not mid-event.

**Craft consequences:**
- **Charge-flips belong at boundaries.** The moment the model is
  already updating is the cheapest place to land new charge — a
  turn placed at a scene cut pays less and lands more (06 §3's
  scene-boundary rule).
- **Entities go cold at boundaries.** Referents drop from active
  focus across a cut — re-anchor with name + attribute on re-entry
  (LE-27 mechanism; line-coherence's wave resets at ¶ boundaries).
- **The chapter end is the mega-boundary** — the model's biggest
  update point, which is why the kicker and the held loop live
  there and not mid-scene.
- **Unmarked shifts cost double** — a boundary the page doesn't
  mark forces an update with no signal (Zwaan's model-rebuild tax;
  line-coherence's marked-move adjudication).

## 4. Attention follows prediction error — the moderate-surprisal band

Predictive processing + Berlyne's inverted-U (1971): attention is
captured by *surprisal* — deviation from expectation — and the
dose-response is non-monotonic:

```
zero surprisal        → boredom → skim/abandon  (P3: trivially-right)
moderate surprisal    → pull    → the healthy band (P3: surprised-with-cause)
unbounded surprisal   → confusion → model-rebuild tax, drop (P3: confused)
```

This is the attention-side statement of what reader-measurement's
P3-continuation probe measures at the exit boundary. Two corollaries
the chapter can act on:

- **Surprisal must be caused.** A violated prediction with a
  discoverable cause re-engages the model (the good outcome); a
  violated prediction with no cause reads as error — the same
  reason unmarked withholds confuse instead of intrigue
  (marked-withhold rule).
- **Habituation is the decay term** — the same surprisal repeated
  stops being surprisal (Shklovsky automatization; felt-faults F-1/
  F-7). A pull-device used identically three scenes running is
  already paying less.

## Part II — EMOTION

## 5. Emotion is a goal-juncture signal — the legible-want law

Oatley & Johnson-Laird (1987): emotions are the nervous system's
signals at **junctures of plans** — points where the evaluation of
a goal's success *changes* (progress, frustration, threat, loss,
completion). An emotion is not a response to an event; it is a
response to what the event *means for a goal*.

**The legible-want law:** the reader cannot feel a juncture whose
goal they cannot state. Emotion on the page requires:
1. a want the reader can name (legible, current),
2. a juncture — an event that visibly changes the want's odds,
3. the change *priced* (what is lost/won rendered, not asserted —
   P2's quotable-stakes rule is the same mechanism one level down).

Every "flat" emotional beat in the failure taxonomy decomposes to
one missing term: want illegible, or change unpriced. **"Packaged
emotion"** (the AI tell — named feeling with no juncture) is the
signature failure: the label is delivered *instead of* the
appraisal, and the reader feels nothing because there was nothing
to appraise.

## 6. Identification = the reader runs the plan, not reads the feeling

Oatley (1994): literary emotion works by **identification** — the
reader adopts the character's goals and plans and runs them as
their own simulation. Mar & Oatley (2008) formalize it: fiction is
a *simulation* of social experience; the emotion felt is the
reader's own appraisal of the simulated juncture.

Two craft consequences:

- **The reader must be given the plan to run.** Interiority works
  not because feelings are described but because goals, options,
  and appraisals are made available to simulate. A chapter whose
  POV never lets the reader inside a want produces spectatorship,
  not identification (the "spectator MC" fault from run-1).
- **Embodied > labeled** for beats that must land. Sensory and
  action language recruits the reader's own sensorimotor machinery
  (Speer 2009 fMRI — reading action/sensation activates the matching
  representations); naming an emotion transmits a *datum* instead
  of a simulation. The selection rule (when each mode is legal) is
  line-energy's LE-28 — this file supplies the mechanism: showing
  works because it makes the reader run the plan on their own body.

**Boundary caveat:** the *transfer* claim — fiction makes readers
more empathetic in life — has failed replications (Panero et al.
2016 vs Kidd & Castano 2013). Do not cite it. The simulation
mechanism *within the reading* is the safe, load-bearing claim.

## 7. The chapter's emotional ledger is written at peak and end

Peak-end (Kahneman — corpus, psychology file): remembered
experience ≈ peak + ending, not the integral. At chapter scale:

- **The spike is the peak** — the highest-charge beat is what the
  chapter will be remembered by. It earns deliberate placement
  (the pull-curve's declared apex; the "spike-first" drafting rule
  commits it verbatim before the scene's prose exists).
- **The kicker is the end** — the last lines set the residue the
  reader carries into the next session AND the emotional frame of
  the return decision. A chapter whose last page deflates the peak
  it just paid is spending its memory to close a loop that should
  have stayed open.
- **Emotional residue carries** — the felt-state at a scene's close
  is the entry emotion of the next (the carryover rule). Transitions
  that need a valence reset must earn it on-page; an unearned reset
  reads as a broken model, not a mood change.

## 8. Chapters need valence SHAPE — the six-arc evidence

Reagan et al. (2016, 1,327 Gutenberg novels, hedonometer): six
basic emotional arcs — Rags-to-riches (rise), Tragedy (fall),
Man-in-a-hole (fall-rise), Icarus (rise-fall), Cinderella
(rise-fall-rise), Oedipus (fall-rise-fall). **Most downloaded:
Icarus, Oedipus, and two sequential Man-in-a-hole** — i.e., the
popular shapes all contain reversal and recovery, not monotonic
rise.

At chapter scale this licenses the temperature law as canon, not
convention: a single valence sustained across a chapter is a
non-arc — the same failure as single-temperature texture
(felt-faults F-1) one level up. The applied six-register coverage
table (wonder/warmth/tension/triumph/humor/grief — pacing-and-tempo)
is the operational form; the mechanism is that emotional *movement*
is the stimulus, and a reader habituates to a held valence the same
way they habituate to a held stimulus.

## 9. Hedonic contrast — the rest beat earns the spike

Emotion is appraised *relative* to the running baseline. Two
consequences:

- **Relief and triumph need prior compression** — the same win
  lands differently against a chapter that braced first vs one that
  coasted. The tension-release cadence (pacing-and-tempo: every
  spike metabolized in ~1–2 chapters; >2 low chapters = drift) is
  the applied form; the mechanism is contrast, not rhythm for its
  own sake.
- **Bracing fatigues** — sustained threat with no metabolization
  flattens (the NUMB flag). A reader braced too long stops
  bracing — the emotion exhausts because the appraisal stops
  updating.

## 10. The sympathy engine — what makes a reader attach early

T1 craft canon (Swain, McKee, Snyder's "save the cat"), consistent
with the appraisal machinery: attachment forms when the reader can
run a plan on the character's behalf. The four feeds, roughly in
order of leverage:

1. **a legible want** — the base requirement (§5);
2. **action** — the character moves toward the want (a passive MC
   gives the reader nothing to run; the spectator fault);
3. **undeserved cost** — a juncture where the evaluation drops
   without the character earning it (the cheapest sympathy
   generator);
4. **competence or warmth shown early** — a demonstrated capability
   or kindness gives the plan a reason to be worth running.

A sketch-to-chapter skill inherits most of this from the sketch —
but the *rendering* rule is its own: whichever feed the sketch
supplies, at least one must be on-page inside the opening window,
or the reader has no plan to run.

## 11. The assembled chapter formula — mechanism to slot

| requirement | mechanism | operational form |
|---|---|---|
| live loop per ~250w window | attention lapses 20–40% continuously (§1) | question/conflict/clock/off-detail per window |
| legible want per scene | emotion needs a goal to appraise (§5) | the reader can state what the POV wants now |
| priced junctures | emotion fires at evaluation changes (§5) | every turn names what's lost/gained, on-page |
| boundaries carry charge | model updates at cuts (§3) | turns at scene cuts; kicker at chapter end |
| moderate surprisal | attention follows prediction error (§4) | caused-but-unpredicted turns; marked withholds |
| valence movement | habituation to held stimulus (§8/§9) | temperature alternates; rests earn spikes |
| peak + end engineered | memory = peak + end (§7) | declared spike; kicker holds ≥1 loop open |
| easy parse | parse-tax steals attention budget (§1, easy-language) | the formula card in easy-language.md |
| held loop at close | the return decision is made at the last lines (§2) | ≥1 marked open question at exit |

## 12. Honest limits

- The mind-wandering percentages are lab reading (War and Peace on
  eye-trackers) — serialized genre reading on phones will differ in
  magnitude, not direction. Treat as "large and constant", not as
  a calibrated number for webfiction.
- Reagan's popularity evidence is a *download* proxy on 19th-century
  English novels — the valence-variation principle is the claim,
  the specific arc ranking does not transfer to Royal Road.
- Sympathy-engine rows are T1 craft canon — mechanism-consistent
  but not experimentally isolated per item.
- These are the *preconditions* of felt experience, not guarantees:
  a chapter can satisfy every row and still read dead (the
  structure ≠ felt boundary stands — reader-measurement §5).
- Identification research predates serialized webfiction; nothing
  here is validated against reader-behavior logs from serial
  platforms — internal forge evidence is the closest calibration.
