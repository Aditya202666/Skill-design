---
domain: fiction-craft
topic: line-coherence — sentence-to-sentence topical continuity
  (the "wave"): thematic progression, centering transitions,
  marked vs unmarked topic shifts, and why a page can resolve
  every referent and still read jumpy
last-verified: 2026-11-22
sources:
  - Daneš, "Functional Sentence Perspective and the Organization
    of the Text", in Daneš (ed.) Papers on FSP, 1974 — T0
    (theme/rheme, the four progression patterns, "skeleton of
    the plot" 114)
  - Grosz, Joshi & Weinstein, "Centering: A Framework for
    Modeling the Local Coherence of Discourse", Computational
    Linguistics 21(2), 1995 — T0 (Cb/Cf, CONTINUE > RETAIN >
    SMOOTH-SHIFT > ROUGH-SHIFT via Brennan-Friedman-Pollard
    1987 / Walker-Iida-Cote 1994)
  - Clark & Haviland, "Comprehension and the given-new
    contract", in Freedle (ed.) Discourse Production and
    Comprehension, 1977 — T0 (given opens, new lands)
  - Halliday & Hasan, "Cohesion in English", 1976 — T0
    (cohesive ties taxonomy: reference, substitution,
    conjunction, lexical)
  - Hasan, "Coherence and cohesive harmony", in Flood (ed.)
    Understanding Reading Comprehension, 1984 — T0 (cohesive
    harmony index; central vs peripheral tokens)
  - Witte & Faigley, "Coherence, Cohesion, and Writing
    Quality", College Composition and Communication 32(2),
    1981 — T0 (high-rated essays differ from low-rated chiefly
    in cohesion technique — cohesion predicts JUDGED quality,
    not just comprehension)
  - Barzilay & Lapata, "Modeling Local Coherence: An
    Entity-Based Approach", Computational Linguistics 34(1),
    2008 — T0 (entity grid: entities × sentences with S/O/X
    roles; transition distributions predict coherence and
    readability ratings)
  - Reber, Schwarz & Winkielman, "Processing Fluency and
    Aesthetic Pleasure", Personality and Social Psychology
    Review 8(4), 2004 — T0 (fluency → judged quality/pleasure:
    the mechanism under "it reads stupid")
  - Zwaan & Radvansky, situation-models, 1998 — T0, already in
    corpus (reader-measurement.md §1: unmarked shifts force
    model rebuild)
  - internal primaries: webnovel-forge-2 ch-001 wildmarch
    author's felt verdict ("jumpy") + span map in
    work/line-coherence/; cohesion-classes.md C-5; line-energy
    LE-6/7/8 — T0-internal
coverage-manifest: [theme/rheme and the four progression
  patterns, centering transition table and Rule-2 ordering,
  given→new chain version, the marked-move adjudication
  (legal vs fault shifts incl. presentatives), cohesion→
  judged-quality evidence (Witte & Faigley, Hasan, fluency),
  entity-grid measurement lineage, fiction-specific rules
  (POV-as-hypertheme, vehicle-import churn, dialogue
  exemption), the broken-wave fault signature + detector
  sketch, the inverted-U monotony bound]
boundary: line-level TOPICAL continuity only — referent
  resolution, introductions, and ¶-level cuts live in
  cohesion-classes.md (C-1…C-12); intra-sentence ordering and
  cold subjects live in line-energy LE-6/7/8; global scene/
  pull structure in reader-measurement.md. Does NOT cover
  rhythm/prosody (line-energy §4), register fingerprinting,
  or judge reliability (agent-ops/judge-canon.md). Serial-
  fiction-specific wave norms are unmeasured academically —
  engine evidence is internal, marked as such.
---

# Line-coherence — the wave canon

The author's verdict "jumpy / feels stupid" is a *construct*, not a
taste. A page can resolve every pronoun, pass every referent check,
and still break the reader — because referential cohesion and topical
continuity are different layers. This file is the line-level topical
layer: what the wave is made of, what breaks it, what's a legal move.

## 1. The two layers (why the existing instruments can't see this)

- **Referential cohesion** — every definite expression resolves
  (Halliday & Hasan ties; the engine's C-1/C-4/C-8/C-10 classes,
  LE-9…LE-13). Necessary, not sufficient.
- **Topical continuity** — each sentence's *aboutness* chains to what
  the previous sentence established. This is the layer the reader
  feels as flow vs. jumpiness. The engine had no class for it: C-5
  operates at ¶-level only; LE-7 flags cold subjects singly, not
  churn-runs.

Witte & Faigley (1981): high- vs low-rated essays differ chiefly in
cohesion technique — not errors, not syntax. Cohesion predicts the
*judged* quality. Reber et al. (2004): processing fluency → aesthetic
pleasure and judged quality — the felt-verdict mechanism. A reader
who must rebuild the topical frame each sentence reports the text as
"jumpy, stupid" — fluent text is judged smarter.

## 2. Thematic progression (Daneš 1974) — the wave's grammar

Each clause splits into **theme** (point of departure — what it's
about) and **rheme** (the new push — what's said about it). Progression
patterns:

| pattern | rule | feel / use |
|---|---|---|
| **constant theme** | T₁ = T₂ = T₃… | "he… he… he…" — primer-flat in long runs; fine for tight action |
| **simple linear** | R_n becomes T_{n+1} | the handoff — "a chest… Inside: letters… The top letter…" — the strongest wave in narrative |
| **derived themes** | T's all derive from a declared hypertheme | "the signs came in ones and twos" then copse/field/hedge/toll-hut — accumulation under a named frame |
| **split rheme** | R forks into two chains | alternating two threads — legal, higher load |

Operational: "thematic progression might be viewed as the skeleton of
the plot" (Daneš, 114). A paragraph with no detectable progression —
each T unrelated to the prior R and no hypertheme — is beads on a
string: every sentence starts a new thread.

## 3. Centering (GJW 1995) — the formal jumpiness score

Each utterance has forward-looking centers (Cf) and one backward-
looking center (Cb — the entity the utterance is "about," linking back).
Four transition types, ordered by reader cost:

| Cb_t = Cb_{t−1}? | Cb_t is most salient? | transition |
|---|---|---|
| yes | yes | **CONTINUE** — free |
| yes | no | **RETAIN** — cheap |
| no | yes | **SMOOTH-SHIFT** — costs, legal |
| no | no | **ROUGH-SHIFT** — the jump |

Rule 2 (BFP ordering): CONTINUE > RETAIN > SMOOTH-SHIFT > ROUGH-SHIFT;
sequences matter — CON-CON reads smooth, SHIFT-SHIFT reads jumpy.
**The "jumpy" signature is a run of consecutive shifts** — every
sentence about a different center. A single shift inside a continuing
run is a move; five shifts in a row is churn.

## 4. The marked-move adjudication (mirrors the marked-withhold rule)

Not every topic change is a fault. Legal shifts are **marked** by the
page itself:

- **Presentative constructions** — "A small chest rode on the seat
  beside him" / "There was a courier by the hearth" — the grammar
  itself flags new-entity-arriving; indefinite new subject + stage/
  location verb = the canonical legal intro.
- **Frame declaration** — naming the hypertheme before the list
  ("the signs came in ones and twos" → then each sign gets its own
  theme, derived not cold).
- **Attention/space/time markers** — "Outside the window…", "Afterward,
  in the yard…", "Then memory arrived out of order." — a connector or
  pivot phrase converts a cut into a move.
- **Spike/fragment lines** — the lone one-liner ("His hands were
  wrong.") is a beat-marked shift; the form signals the jump, the
  reader pays it as emphasis.

Unmarked = none of the above: the new subject just *is* there, in
theme position, mid-run, twice in a row. Unmarked churn is the fault;
marked shift is narration doing its job.

## 5. Fiction-specific signatures

- **The POV is the standing hypertheme.** In close limited POV the
  perceiver is the derived-theme source: perceptions, body, and
  judgments all chain through them legally even when surface subjects
  differ. The skeleton's `perceiver:` row already declares it —
  drafting that exploits it gets the wave for free.
- **Vehicle-import churn** (the engine-specific signature, observed in
  ch-001): simile/metaphor vehicles smuggle foreign entities into the
  topical stream — "the flat voice it used for reading *patch notes*
  … the way a man sets down a *weapon*", "*severance packages*…
  *auditor*… *the board*". Vehicles belong in the rheme; when a
  vehicle's entity takes the next sentence's theme slot, the chain
  is now about the metaphor, not the scene. Hunt: does each imported
  vehicle die in its own sentence?
- **Interiority braids** are where churn concentrates: evaluation
  runs alternate callback-entities (the room, the letters, the freeze,
  the auditor) — every referent warm, every center shifted. C-12 caps
  eval-run *length*; the wave rule caps eval-run *unmarked topic
  churn*.
- **Dialogue chains differently** — adjacency pairs (question/answer,
  offer/refusal) chain by speech-act, not by topical entity. The wave
  rule targets narration and interiority; dialogue gets the dangle
  rule's treatment instead (C-3 already owns).
- **Scene/¶ boundaries are resets** — a new paragraph can open a new
  chain legally if the boundary itself is the mark; C-5's bridge rule
  owns the ¶-boundary, this file owns intra-¶.

## 6. The broken-wave fault signature + detector sketch

- **Fault:** ≥2–3 (TUNE per novel corpus) consecutive sentences in
  narration/interiority whose topical entity shares no referent with
  the prior sentence's theme or rheme, with no mark (presentative,
  frame-declaration, marker, boundary). Report spans, never scores —
  same posture as the other instruments.
- **Detector sketch (probe, not regex):** cold reader names the
  topical entity of each sentence in a paragraph; consecutive
  no-link transitions = shifts; a run of shifts with zero marks =
  the finding. Lexical-overlap metrics CANNOT proxy this — pronouns,
  ellipsis, and synonym-chains defeat string matching; the entity
  grid (Barzilay & Lapata 2008) is the formal ancestor of why this
  needs distributional, not surface, tracking. Regex arms = noise =
  dead sensor. Don't ship them.
- **Generation rule:** each narration sentence's opening entity is
  (a) the prior rheme's entity, (b) the standing perceiver/hypertheme,
  or (c) marked as a move (presentative / frame / marker). Interior
  runs declare their thread ("he turned it over in the privacy of
  his own arithmetic" is legal frame-declaration *if the arithmetic
  then stays one topic*).

## 7. The inverted-U — the write-target warning

Maximal continuity is not maximal quality. Constant-theme chains at
high density produce primer/MTL prose — the engine's own sameness
failure. The healthy band is *continuity with marked moves*: mostly
CONTINUE/RETAIN/linear handoffs, shifts spent deliberately and marked.
A wave-scan armed to "zero churn" manufactures monotony — the same
conformance-capture §6 exists to prevent. The scan reports unmarked
churn-runs; it never counts total shifts.

## 8. Honest limits

- Theme/rheme and Cb annotation on literary prose carry real
  annotator disagreement — bench at *span* agreement, not
  sentence-level truth.
- Centering was built for short local discourse segments, mostly
  non-narrative; the four-transition cost ordering is the durable
  core, the formal machinery is a heuristic in fiction.
- Hasan's cohesive harmony is a count of ties, not meaning —
  peripheral tokens can stay unchained legally (narrative tolerates
  more periphery than exposition); don't metric CHI directly.
- Webserial-specific wave norms (do webnovel readers tolerate more
  churn than literary readers?) — unmeasured; the novel's own corpus
  band + author verdict are the calibration, per reader-measurement.
