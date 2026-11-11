---
domain: fiction-craft
topic: reader-measurement — what "want the next page" is made of,
  and how each instrument measures one construct of it
last-verified: 2026-11-22
sources:
  - Loewenstein, "The Psychology of Curiosity: A Review and
    Reinterpretation", Psychological Bulletin 116(1), 1994 — T0
  - Brewer & Lichtenstein, "Stories are to entertain: a
    structural-affect theory of stories", J. Pragmatics 6, 1982 —
    T0 (suspense/curiosity/surprise = discourse ordering)
  - Zwaan & Radvansky, "Situation models in language comprehension
    and memory", Psychological Bulletin 124(2), 1998 — T0
  - Kintsch & van Dijk, "Strategies of Discourse Comprehension",
    1983 — T0 (construction-integration)
  - Gerrig, "Experiencing Narrative Worlds", 1993 — T0
    (transportation)
  - Nell, "The Psychology of Reading for Pleasure: Needs and
    Gratifications", Reading Research Quarterly 23(1), 1988 — T0
    (the ludic reader)
  - Oatley, "A taxonomy of the emotions of literary response and
    a theory of identification", Poetics 22, 1994 — T0
  - v1 internal primaries: webnovel-forge/optimization/engagement-rnd/
    02,07,08 (author 60→70–75 delta; ReaderScope trajectory finding;
    +40% turning-point placement when discourse features declared);
    _shared/cohesion-classes.md; forge2 s0-verdict.md — T0-internal
coverage-manifest: [info-gap theory applied to question-ledgers,
  discourse-ordering as the plan-time control variable, situation-
  model five dimensions → comprehension-fault map, transportation
  and the felt layer, probe→construct map P1–P5, mid-book
  +summaries rule, marked-withhold adjudication, turning-point
  misplacement countermeasure]
boundary: does NOT cover judge reliability or evaluation protocol
  (→ agent-ops/judge-canon.md); does not restock craft banks — the
  reference-library story-craft/ shelf already carries applied canon
  (reader-promises, pace-craft, pacing-and-tempo, chapter-types);
  webserial-platform engagement data is academically thin — serial
  specifics rely on v1 fire-evidence, marked as such.
---

# Reader-measurement — the canon under the quality layer

The engine's probes are not ad-hoc questions. Each one interrogates
a named construct in the comprehension-and-pull literature. This file
is the map: construct → what it is → which probe owns it → what the
finding means.

## 1. The reader runs a situation model, not a text

Zwaan & Radvansky (1998): readers maintain a live simulation of the
story world over ~5 dimensions — **time, space, causation,
intentionality, protagonist**. Comprehension cost spikes when the
model must be rebuilt (a shift with no marker) and the reader either
pays a tax (re-reads, infers) or loses the thread.

**Operational rule:** a comprehension fault is never "a wrong line" —
it is *a line whose support never arrived on-page*. The reader's
model is the only ledger; intent, plan, and bible are invisible to it.

This is the construct under the C-1…C-12 taxonomy (see
`reference-library/canon/cohesion-classes.md`): each class is one way
the page can assume model-state it never built — use-before-intro,
premise-withheld, dangled speech-acts, unattached narration, cold
topic-cuts, orphan reactions, smuggled position-changes, colliding
role-nouns, unmarked time-skips, unseen knowledge, unbridged
mode-jumps, unanchored eval-runs.

## 2. Curiosity is an information gap with three conditions

Loewenstein (1994): curiosity fires when a reader perceives a gap
between what they know and what they want to know — and only when
(a) the gap is *noticed* (the page must make it visible), (b) the
gap is *reference-specific* (a question about a thing, not vague
unease), and (c) the reader judges it *closable* (the text promises
an answer exists and is coming).

**Probe mapping — P1 question-ledger:** "the questions I'm still
reading to answer" enumerates the reader's open gaps at each scene
boundary. An empty list = no closable gap noticed = dead zone — this
is not a stylistic opinion, it is the information-gap construct
reporting zero. >3 scenes unpaid = the gaps went stale: open too
long without progress payments and the reader stops holding them
(the serial-craft shelf's ~6-chapter horizon is the applied version).

**The marked-withhold rule** (the adjudication between pull and fog):
a deliberate gap is legal *only when the page marks it* — a beat that
notices the gap, a named delay, a filed question. Marked = the gap
is noticed and promised → pull. Unmarked = the gap is invisible →
the reader loses model-state → confusion, not curiosity. P5 flags
unmarked gaps only; flagging marked ones would punish the mechanism
that creates pull.

## 3. Suspense, curiosity, surprise are the same events in different orders

Brewer & Lichtenstein (1982): the emotional outcome of a story
segment is determined by *where information sits in discourse order*,
not by the events — suspense needs the threat known and the outcome
unknown (early disclosure), curiosity needs a past gap hinted and
hidden (withheld antecedent), surprise needs zero setup. Same events,
three different emotions purely by ordering.

**Operational rule:** discourse order is a *measured plan-time
determinant*, not a style choice. v1 engagement-rnd 08 carries the
generator-side finding: LLMs place turning points early by
construction, and declaring discourse features improves placement
~40%. So the plan owns the ordering — CQUESTION, pull curve,
therefore/but/meanwhile — and "derive, don't default" is canon, not
preference.

**Probe mapping — P3 continuation:** at each exit the reader predicts
the next beat. The three verdicts are the ordering test:
- *trivially-right* — zero surprisal: the order gave away the answer
  (or the answer was never a gap).
- *surprised-with-cause* — the good outcome: prediction violated but
  causally grounded; the ordering did its job.
- *confused* — prediction impossible; either an unmarked withhold
  (a fault) or a gap the page never made visible.

## 4. Stakes must be quotable to exist

A stake the reader cannot point to does not constrain anything —
"the danger was real" is intent, not page. Loss-framing only works
when the *cost of failure is rendered* (a line establishing what is
lost, priced, or forfeited).

**Probe mapping — P2 priced-stakes:** "if the POV fails here, quote
the line establishing what's lost." Ungroundable = UNPRICED — the
scene runs on unpriced risk, which reads as low stakes regardless of
how dangerous the events nominally are.

## 5. Transportation is the felt layer's construct

Gerrig (1993): narrative transportation — immersion as a measurable
state the reader enters and *exits* on disruption. Nell (1988): the
pleasure reader's behaviors — absorbed reading vs. skim vs. abandon —
are observable response signals, not taste mysteries.

**Window mapping — the felt layer** scans for the conditions that
break or never build transportation: sameness (one scaffold/color —
the stimulus habituates, attention exits), dead bands (skim zones —
the reader's own behavior report), stumble-points (prose defects
that eject the reader mid-model), promised-not-felt (the page
declared an emotion the rendering never delivered — an Oatley-style
identification failure: the reader was told, never simulated).

**The construct boundary that makes the window mandatory:** P1–P5
measure the *structural* preconditions of pull; the felt layer
measures whether the texture sustains immersion. A chapter can pass
every structural probe and still be dead to read — S0's run-1
evidence (uniform temperature, spectator MC) is exactly this split.
Structure ≠ felt; the QUALITY-SIGNAL carries both, labeled.

## 6. The mid-book reader-model: +summaries is mandatory

The probe simulates a reader whose model contains *the shipped
chapters' summaries* — nothing more. A cold read with no summaries
rebuilds the model from the current chapter alone and files
prior-chapter context as confusion (S0 finding 3 — measured, not
theorized). Mid-book probes run `+summaries` or their P5 rows are
artifacts.

## 7. Probe → construct map (the retrieval table)

| probe | construct | canonical name | what a finding means |
|---|---|---|---|
| P1 question-ledger | information-gap tracking | Loewenstein | empty = dead zone; >3 unpaid = stale |
| P2 priced-stakes | on-page loss-framing | — | UNPRICED = risk exists in intent only |
| P3 continuation | predictive model / surprisal | Brewer & Lichtenstein | trivially-right = flat; surprised-with-cause = good; confused = order or visibility fault |
| P4 candidates | conditional want-next | — | picks the beat variant that creates pull |
| P5 confusion-ledger | situation-model breaks | Zwaan | every row = a place the page assumed state it never built; marked-withhold exempt |
| felt window | transportation integrity | Gerrig / Nell | sameness, dead bands, stumble-points, promised-not-felt = immersion exits |
| +summaries | prior-chapter model | situation-model scope | missing = mid-book confusion inflated |

## 8. Honest limits

- These instruments measure *preconditions* (necessary, not
  sufficient). Nothing here decides "is this good" — that is the
  engine's own §11 ceiling, and it stands.
- Webserial-specific engagement data (Royal Road skim rates,
  chapter-drop curves) is academically thin; serial conventions in
  this engine lean on v1 fire-evidence and the story-craft shelf,
  not on this file.
- Reader-response generation research (ReaderScope-style trajectory
  control) is real but early; v1 rnd-08's +40% finding is the
  strongest internal datapoint — treat ordering declarations as
  empirically supported, trajectory *prediction* as unproven.
