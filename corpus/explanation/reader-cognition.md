---
domain: explanation
topic: reader-cognition — how a reader actually builds
  understanding from a text, and what each mechanism forces the
  explainer to do
last-verified: 2026-11-23
sources:
  - Camerer, Loewenstein & Weber, "The Curse of Knowledge in
    Economic Settings", Journal of Political Economy 97(5):1232-54,
    1989 — T0 (better-informed agents can't ignore what they know;
    market forces reduced the curse ~50% but did not eliminate it)
  - Newton, "Overconfidence in the Communication of Intent", PhD
    dissertation, Stanford, 1990 — T0 (tappers predicted ~50% of
    listeners would recognize the tapped song; actual ~2.5%)
  - Kintsch & van Dijk, construction-integration, 1983; Zwaan &
    Radvansky, "Situation models in language comprehension and
    memory", Psychological Bulletin 124(2), 1998 — T0, already in
    corpus (fiction-craft/reader-measurement.md §1: the reader runs a
    live model, not a text)
  - Clark & Haviland, "Comprehension and the given-new contract",
    1977 — T0, already in corpus (given opens, new lands)
  - Cowan, "The magical number 4", 2001 — T0, already in corpus
    (psychology/perception-cognition-emotion.md: ~4 chunks, not 7±2)
  - Sweller, "Cognitive load during problem solving", Cognitive
    Science 12(2), 1988; Sweller, van Merriënboer & Paas, "Cognitive
    architecture and instructional design: 20 years later",
    Educational Psychology Review, 2019 — T0 (intrinsic / extraneous
    / germane loads)
  - Bransford, Brown & Cocking (eds.), "How People Learn", National
    Academies Press, 2000 — T0 (new knowledge is built ON prior
    conceptions; unaddressed misconceptions survive instruction —
    the "fish is fish" finding)
  - Ausubel, "Educational Psychology: A Cognitive View", 1968 — T0
    ("the most important single factor influencing learning is what
    the learner already knows")
  - Kalyuga, Ayres, Chandler & Sweller, "The Expertise Reversal
    Effect", Educational Psychologist 38(1):23-31, 2003 — T0
    (scaffolds that help novices lose effectiveness and can go
    negative for experts)
  - Harp & Mayer, "How Seductive Details Do Their Damage", Journal
    of Educational Psychology 90(3):414-34, 1998 — T0 (interesting-
    but-irrelevant details cut main-idea recall and transfer; the
    mechanism is priming a wrong organizing schema — highlighting,
    objectives, and signaling did NOT undo the damage; end-of-text
    placement mitigated it)
  - Mayer, "Multimedia Learning", 3rd ed., Cambridge UP, 2020 — T0
    (15 evidence-based principles in three groups: reduce extraneous
    processing — coherence, signaling, redundancy, spatial &
    temporal contiguity; manage essential processing — segmenting,
    pre-training, modality; foster generative processing —
    personalization, voice, image, embodiment, immersion, generative
    activity)
  - Sweller & Cooper, "The use of worked examples as a substitute
    for problem solving in learning algebra", Cognition and
    Instruction 2(1), 1985 — T0 (worked-example effect: studying
    worked solutions beats unguided problem solving for novices)
  - Chi, Bassok, Lewis, Reimann & Glaser, "Self-explanations",
    Cognitive Science 13(2):145-82, 1989 — T0 (learners who explain
    the material to themselves learn more; the self-explanation is
    the diagnostic, not a garnish)
  - Gentner, "Structure-mapping: a theoretical framework for
    analogy", Cognitive Science 7:155-70, 1983 — T0 (good analogies
    map RELATIONS and systems, not surface attributes;
    systematicity principle)
  - Gick & Holyoak, "Analogical problem solving", Cognitive
    Psychology 12:306-55, 1980 — T0 (transfer from one analog is
    unreliable without an explicit stated mapping or two analogs to
    induce the schema)
coverage-manifest: [curse of knowledge with numbers (author can't
  simulate the reader), the reader-model account of comprehension
  (missing parts get fabricated, not noticed), working-memory and
  cognitive-load rules for text, the given-new conveyor, prior-
  knowledge anchoring + the misconception rule, expertise reversal
  and its layered-scaffold consequence, seductive-details /
  detail-is-not-completeness rule, the four text-side Mayer
  principles that apply to prose, analogy and worked-example canon
  with the explicit-mapping rule, self-explanation as the
  comprehension diagnostic]
boundary: mechanisms only — the applied ordering/section/format/
  completeness rules live in explanation/report-craft.md. Line-level
  topical-continuity mechanics (theme/rheme, centering, marked
  shifts) live in fiction-craft/line-coherence.md — written for
  fiction but the wave mechanics carry over. Perception/attention
  fundamentals (change blindness, preattentive processing, fluency)
  live in psychology/perception-cognition-emotion.md. Does NOT cover
  judging whether a produced explanation is good (→ agent-ops/
  judge-canon.md) or visual/diagram explanation (→ ui/).
---

# Reader-cognition — the mechanisms every explanation serves

An explanation is not a transfer of facts; it is scaffolding for a
model the reader must build. Every craft rule in `report-craft.md`
traces to a mechanism here. The mechanism is the root, the form is
the branch.

## 1. The author cannot simulate the reader — the curse of knowledge

| Evidence | Finding | Consequence |
|---|---|---|
| Camerer, Loewenstein & Weber 1989 | Better-informed agents cannot ignore their private knowledge when predicting what others will do — even paid to. Market competition removed only ~half the bias | The writer's own judgment of "is this clear" is structurally unreliable — by ~50%+ of the gap. Clarity must be checked against the READER, never asserted from the desk |
| Newton 1990 (tappers/listeners) | Tappers predicted listeners would name ~50% of tapped songs; listeners named ~2.5% | A 20x overestimate of comprehension is the documented default, not the edge case |

**Rule — the explainer's fault line.** When comprehension fails,
the failure is in the explanation, not the reader. Every unexplained
jump, undefined term, or skipped step is a place the author knew
the answer and forgot the reader doesn't.

## 2. The reader runs a model — missing parts get fabricated, not noticed

Kintsch & van Dijk / Zwaan & Radvansky: comprehension = maintaining
a live situation model built from the text + the reader's priors.
Two consequences a report-writer can't dodge:

- **A missing part does not leave a hole; it leaves a wrong part.**
  The reader fills gaps from prior belief silently. Incomplete
  coverage produces confident misunderstanding — worse than admitted
  ignorance.
- **Comprehension faults surface as downstream confusion**, far
  from the missing piece. A reader lost at section 8 was usually
  dropped at section 3.

This is the mechanism under "don't miss any part": coverage is not
thoroughness for its own sake — it is denial of the reader's
fabrication engine.

## 3. Working memory is the bottleneck — load rules for text

Cowan: ~4 chunks. Sweller: three loads — intrinsic (the material),
extraneous (the presentation's fault), germane (model-building).

| Load | Owner | The explainer's moves |
|---|---|---|
| Intrinsic — the material is just hard | Sequence it | Order by dependency: prerequisites before dependents (Mayer pre-training). Never make a section need something explained later |
| Extraneous — anything that isn't the explanation | Remove it | Every sentence, term, decoration that doesn't build the model taxes it. Mayer's coherence principle: cutting interesting-but-irrelevant material IMPROVES learning |
| Germane — the work of connecting new to known | Fund it | Spend the budget on analogies, worked examples, explicit links to what the reader already holds |

Mayer's text-side principles that apply to prose explanations:
- **Coherence** — cut material that doesn't serve the point, even
  when it's fascinating (see §7).
- **Signaling** — headings, "the key point is", numbered steps:
  the reader's attention is guided, not hunted.
- **Segmenting** — break the flow into reader-paced chunks. A
  section boundary is a working-memory checkpoint.
- **Pre-training** — name and define the parts BEFORE explaining
  the system that uses them.

## 4. The given-new conveyor — sentences are a chain, not a pile

Clark & Haviland: each unit opens on what the reader already holds
(given) and lands on what's new. When a sentence opens with new
material, the reader must construct the bridge themselves — or
fabricate it. Chained: each sentence's "new" becomes the next
sentence's "given". A break in that chain is a felt "jump" even
when every sentence is individually grammatical. (Mechanics in
fiction-craft/line-coherence.md; application in report-craft §5.)

## 5. Prior knowledge is the substrate — anchor to it, confront it

| Evidence | Finding | Consequence |
|---|---|---|
| Ausubel 1968 | What the learner already knows is the single largest factor in what they can learn next | Start where the reader IS: first known anchor, then new material built on it — never the reverse |
| Bransford et al. 2000 ("fish is fish") | Learners interpret new material through existing conceptions; if a misconception isn't directly engaged, the new material gets bent to fit it — the learner keeps the old model wearing new vocabulary | A wrong prior the report never names survives the report. Where a common wrong model exists, name it, show why it fails, THEN give the right one — silence is not neutrality |

Audience calibration is therefore the first question, not a polish
step: what does this reader already hold — correctly and wrongly?

## 6. Expertise reversal — the same help can help or hurt

Kalyuga et al. 2003: instructional techniques highly effective for
novices lose effectiveness — and can impose NEGATIVE load — for
experts. Guidance designed to reduce load for a beginner becomes
extraneous load for someone who has the schema.

**Consequence — layer, don't average.** You cannot pick the right
detail level for "the reader" if the reader is unknown or mixed.
Design the layers: summary → main explanation → deep-dive/appendix,
so each reader self-selects. Scaffolding must be *skippable*, not
omitted — the novice needs it, the expert must be able to step
over it. A report with one fixed detail level is wrong for
someone on every topic.

## 7. Detail is not completeness — the seductive-details trap

Harp & Mayer 1998 — the counter-rule this file exists to prevent
misreading. Students who read passages WITH interesting-but-
irrelevant adjuncts recalled FEWER main ideas and transferred less.
Findings that matter operationally:

- Mechanism: seductive details prime a wrong organizing schema —
  the reader builds the model around the wrong spine.
- Highlighting, stated objectives, and signaling did NOT rescue
  comprehension — you can't fix a seductive detail with a label.
- Placement mattered: details at the START did most damage; at the
  END, less.

**Relevance test:** a detail earns its place by making the central
model more buildable — not by being interesting, adjacent, or
recently-learned. "Cover everything" means every *load-bearing*
part — completeness about the subject's structure, not a dump of
the author's knowledge.

## 8. Analogy and example — the load-bearing tools

| Canon | Finding | Rule |
|---|---|---|
| Gentner 1983 structure-mapping | Good analogies align RELATIONS and systems, not surface features; systematicity: deeper relational overlap = better inference | State the mapping, not just the metaphor: "X is like Y in that [shared relation]; it differs in that [where the mapping breaks]". An unstated difference is a planted misconception |
| Gick & Holyoak 1980 | From ONE analog + no stated principle, transfer is unreliable; two analogs, or one + explicit schema, induce it | Don't trust one comparison to carry a principle — state the principle AND the analogy |
| Sweller & Cooper 1985 worked examples | Novices learn more from worked solutions than from unguided solving | Concrete worked walkthrough > abstract description for any procedure or mechanism — show the flow ON something real |
| Chi et al. 1989 self-explanation | Learners who explain the material aloud/in writing learn more; gaps surface in the attempt | Self-explanation is the cheapest completeness diagnostic — if the author can't explain it back simply, the report doesn't understand it either |

## 9. The comprehension diagnostic — explanation proves itself

Chi: explaining reveals gaps. The Feynman protocol is this canon
in folk dress (popularized, T2 — the mechanism is self-explanation):
explain the subject in plain terms; where the explanation stalls,
imports jargon, or hand-waves — that is a coverage hole, not a
style choice. A report pipeline can run this on its own draft:
every hand-wave is an unowned dependency (see report-craft §4,
the orphan-reference rule).

## 10. What the sources don't settle

- Optimal chunk/section length for technical explainers is
  unmeasured — "short enough that the reader holds the section's
  spine" is a rule of thumb, not a number.
- Expertise-reversal magnitudes for *prose* (vs worked examples/
  problem formats) are extrapolated from adjacent designs.
- Analogical-transfer canon comes largely from problem-solving
  studies; long-form expository transfer is thinner.
- How well LLM-authored explanations inherit these rules is
  unmeasured here — verification of produced reports is
  agent-ops/judge-canon.md's territory.
