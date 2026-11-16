---
domain: fiction-craft
topic: sketch-design — what a chapter sketch must carry to be
  draftable: the story-side derivation canon (idea → beats → want →
  price → questions), the sufficiency bar, the failure taxonomy,
  and the elicitation protocol for thin inputs
last-verified: 2026-11-24
sources:
  - Swain, "Techniques of the Selling Writer" — T0 craft canon
    (scene = goal→conflict→disaster; sequel = reaction→dilemma→
    decision; the alternation IS pacing; sequel length ∝ disaster
    weight)
  - Köppe & Onea — erotetic-structure research — T0 (PITQs:
    potentially inquiry-terminating questions predict suspense;
    the reader must be able to FORMULATE the binary)
  - Loewenstein 1994 — T0, already in corpus (curiosity = noticed,
    reference-specific, closable gap; five situational drivers)
  - Brewer & Lichtenstein 1982 — T0, already in corpus
    (suspense/curiosity/surprise = discourse ordering — a secret's
    reader-awareness is a planning decision)
  - Coyne "best bad choice / irreconcilable goods" — T1 craft
    canon (the dilemma taxonomy; an obviously-right answer isn't
    a dilemma)
  - 100-Endings (arXiv 2604.09854) — T0 (thick beat-sheet ablation:
    per-beat narrative function + info revealed/withheld +
    tension mechanism + stake escalation; ablate → template
    collapse. The sufficiency evidence for "what a beat must
    carry")
  - StoryWriter (arXiv 2506.16445) — T0 (reduce the outline to
    generic sentences → all six quality criteria drop; detail IN
    the plan representation is the lever)
  - DOC, Yang et al. 2023 — T0 (hierarchical outline + controller
    → +20.7pp human-judged interestingness; creative burden
    belongs at plan time)
  - webnovel-forge engagement-rnd 08 — T0-internal (pull is
    located at plan time, not written: chapter-question, prices
    and their visibility beats, escapes closing, the peak's
    position; doctrine audited ≠ doctrine derived — ch-001's flat
    60 was plan-legal and pull-empty)
  - reference-library/narrative/scene-and-tension.md — T0-internal
    (the applied doctrine: units, curiosity engine, three
    structures, promise-ledger math, question stack,
    anti-patterns)
  - reference-library/story-craft/{chapter-types,arc-shapes}.md —
    T0-internal (the chapter-job taxonomy + arc/phase skeletons —
    the "what job does this chapter do" menu)
  - corpus/fiction-craft/premise-design.md §3 — T0 (options-as-
    elicitation for the bare-author case: options get reactions,
    questionnaires get silence — measured 2026-11-22)
  - novel-writer skill `references/intake-fields.md` — the
    downstream contract this file feeds (T0-internal, 2026-11-24)
coverage-manifest: [the sketch as interface contract (fields a
  downstream drafter needs), the story-side vs reader-side
  boundary, the sufficiency bar with its evidence (thick-beats
  ablation, StoryWriter, DOC, ch-001), beat-quality rules (goal
  measurable, conflict escalates, disaster required, causal
  joints), the marked-secret rule (mystery-without-awareness is
  the anti-pattern), the question-stack minimum, the sketch
  failure taxonomy, the bare-idea elicitation wave, the chapter-
  job menu, the one-page sufficiency checklist]
boundary: STORY-SIDE material only — what happens, wants, prices,
  open questions, owed facts, job, exit hook. The READER-SIDE
  derivation (per-scene READER-ENTRY/EXIT, K-MODE ordering, pull-
  curve, spike, skeletons) lives downstream in the drafter —
  novel-writer's chapter-spec owns it; this file deliberately does
  not duplicate it. Premise/book-level gating lives in
  premise-design.md (the six axes); this file is CHAPTER-scale.
  The beat/entity banks a sketcher draws from live in
  reference-library/story-craft/ — this file defines sufficiency,
  not the option menu's contents.
---

# Sketch-design — what a sketch must carry to be draftable

A sketch is an interface artifact: its only job is carrying enough
structure that a drafter (human or skill) never has to invent the
load-bearing decisions. The downstream contract (novel-writer's
intake): `POV+WANT · PROMISE · PRICE · OPEN · OWED · HOOK · PRIOR`.
This file is the canon for producing it — the sufficiency bar, the
failure modes, and the elicitation wave for when the author arrives
with "a boy in a market" and nothing else.

## 1. The boundary — story-side vs reader-side

The measured split (engagement-rnd 08, planner/drafter):

| side | owns | fields |
|---|---|---|
| **story-side (the sketcher)** | what happens + why it matters | POV+WANT, PROMISE/job, PRICE, OPEN questions, OWED facts, HOOK, PRIOR, the beat chain |
| **reader-side (the drafter)** | what the reader holds and when | READER-ENTRY→EXIT deltas, K-MODE ordering, pull-curve, spike, skeletons, prose |

The sketcher stops at the story boundary. It does NOT decide
reader-entry states, knowledge-modes, or curve positions — those
need drafting adjacency (the drafter confirms or derives). The
sketch CAN declare a *preferred* secret-awareness ("the reader
should notice the letter's wax is wrong") — as story material the
drafter's K-MODE consumes, never as a locked ordering.

## 2. The sufficiency bar — what "thin" means, with evidence

Three independent findings converge on the same bar:

- **100-Endings ablation:** beats carrying *narrative function +
  info revealed/withheld + tension mechanism + stake escalation*
  constrain generation away from template; stripped to thin beats
  the story collapses to default patterns.
- **StoryWriter ablation:** reducing the outline to generic
  sentences dropped all six quality criteria — the detail must be
  IN the sketch, not implied.
- **DOC:** +20.7pp judged interestingness from plan-side
  scaffolding — the creative burden lives here, not downstream.
- **ch-001 (internal):** a spec that named events but never the
  pull locations produced a 60-rated chapter — plan-legal and
  pull-empty. Sufficiency is about *what the plan locates*, not
  how complete the event list is.

**The bar:** a sketch is draftable when every beat carries its
job (what it does to the story's question-set), not just its
event. "She searches the drawer" is an event; "she searches the
drawer — but the map isn't there" is a beat (it converts the
want, opens a question, prices the delay).

## 3. The beat chain — Swain units + causal joints

Every beat is one of two units (Swain):

- **scene** — goal → conflict → disaster: the want must be
  *measurable by the reader* ("find the map" not "plan the job"),
  the opposition must *develop* (a single obstacle answered once
  is a task, not a conflict), and the outcome must be
  logical-but-unanticipated: "yes, but" or "no, and" — never
  clean. A clean-ending scene gives the reader permission to
  sleep.
- **sequel** — reaction → dilemma → decision: the metabolization
  unit. Cutting it is how chapters become event lists; its length
  is proportional to the disaster's weight (cheap disaster + long
  sequel = melodrama).

**The joint test:** beats chain by `therefore` / `but` /
`meanwhile` — never `and then` (Parker-Stone; the event-list
tell). A sketch reading as "and then… and then…" is a timeline,
not a story — causally-linked-or-fold is the fix, applied at
sketch price.

## 4. The question minimum — pull must be nameable

From scene-and-tension + reader-model:

- **≥1 open question the reader can notice** — Loewenstein's
  three conditions (noticed, reference-specific, closable) applied
  at sketch time: a secret exists ≠ a gap exists. **The marked-
  secret rule:** every withheld thing in the sketch declares what
  the reader knows about it — "Kell finds a forged letter AND the
  wax is house-red but unstamped" is a sketch that marks its gap;
  "a letter" alone ships mystery-without-awareness (zero pull,
  then a flat reveal).
- **A PITQ where suspense lives** — the binary the reader can
  formulate ("does the archivist wake / doesn't she") — an
  unformulable question is the suspense failing upstream.
- **≥1 held loop at exit** — the sketch names the question that
  survives the chapter (the exit decision needs carried tension).
- **≥1 mid-chapter payment** — the toll-booth rule: the hook is
  never the only reward. The sketch's payment uses the five
  flavors (micro-advancement / clever-win / small-reveal /
  set-piece / genre-candy) — named, so the drafter doesn't have
  to invent one.

## 5. The job declaration — what the chapter does

Every sketch declares its **chapter job** — the reader-facing
function, picked from the closed type-set (chapter-types):
spike / build / reveal / cooldown / bridge / descent / bond /
turn / consolidation / witness / eruption. The job is what makes
"what happens" into "what this chapter is FOR" — a build chapter
that winds a clock and a reveal chapter that cracks a mystery
need different event shapes. Optional modifier (`build+dread`).
A sketch with no declared job gives the drafter a shape choice it
shouldn't be making.

## 6. The failure taxonomy — what a sketch must not ship

| fault | signature | the check |
|---|---|---|
| event-list | and-then joints | every joint names therefore/but/meanwhile |
| no legible want | the reader can't state what POV wants this chapter | want is measurable + current-chapter |
| unpriced stakes | "it matters" never becomes quotable | the price is a thing the page can show |
| packaged emotion | an emotion label substitutes for its juncture | the sketch carries the juncture (the rejection's cost), never just "she was devastated" |
| silent secret | hidden thing with no reader-awareness declared | the marked-secret rule, per secret |
| no exit pull | the chapter closes every question | ≥1 held loop named |
| toll-booth | all setup, the hook is the only reward | ≥1 mid-chapter payment named |
| unplanted turn | the reversal has no prior trail | every turn cites its plant |
| vague goal | "explores the market" as a beat | goal measurable by the reader |
| fused payload | two load-bearing things in one beat | split — each priced beat gets its own slot |

## 7. The bare-idea elicitation wave — when the input is nearly empty

Premise-design's measured lesson applies at chapter scale:
**options get reactions, questionnaires get silence.** The
sketcher's intake is the same wave, smaller:

1. **Seed scatter** — 3–5 candidate *engines* the raw material
   could carry, each differing on a load-bearing axis (different
   want, different price, different live question) — never
   costume differences. Sources: the beat banks (arc-shapes'
   17 templates at arc scale; at chapter scale the type-set +
   thread-generators).
2. **Reaction read** — the author kills/keeps/mixes; the reaction
   IS the taste data.
3. **Converge** — 2–3 refined sketches inside the surviving
   direction, each with a marked recommendation + its pressure
   named.
4. **Lock** — the picked sketch fills the contract fields; thin
   rows become the first findings.

The general protocol (divergent→convergent, marked recs, author
picks once) is decisions/quality.md canon — this is its fiction-
chapter instance.

## 8. The sufficiency checklist — the one-page gate

A sketch is draftable when every row answers in one line:

- [ ] POV + chapter-want (measurable, this-chapter)
- [ ] the chapter's job (from the type-set) + optional modifier
- [ ] PRICE — quotable-on-page form
- [ ] ≥1 OPEN question the reader can notice (marked)
- [ ] secrets: each declares its reader-awareness
- [ ] OWED facts (what the reader needs ≤500w in)
- [ ] beat chain — therefore/but joints; each beat is scene or
      sequel, no clean dead ends
- [ ] ≥1 mid-chapter payment (flavor named)
- [ ] ≥1 held loop at exit + hook kind
- [ ] PRIOR summary (if chapter ≥2)

Missing rows aren't failures — they're the sketch's first
findings. A drafter receiving this sketch validates fields and
derives reader-state; it never excavates.

## 9. Honest limits

- The sufficiency evidence is at outline/plan granularity —
  whether it fully transfers to a 1–2-paragraph sketch is
  extrapolated (StoryWriter's "detail in the representation"
  principle carries, the exact field set is convention).
- The type-set and banks are engine conventions (webnovel-forge)
  — the taxonomy is craft canon (Swain/Sanderson/serial
  doctrine), the specific menu is internal.
- Elicitation is validated at premise scale (options-as-
  elicitation measured on the bare-author case); chapter-scale
  transfer is the same mechanism, untested separately.
- A sufficient sketch still doesn't guarantee a good chapter —
  it guarantees the drafter never has to *guess*. The reader-
  side half (ordering, curve, probe) decides the rest.
