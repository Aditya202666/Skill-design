---
domain: explanation
topic: report-craft — the applied canon for producing a
  complete-but-simple explanation of a subject: ordering,
  coverage instruments, cross-reference discipline, formats,
  and validation
last-verified: 2026-11-23
sources:
  - Minto, "The Pyramid Principle", 1987 (rev. 1996) — T0 (answer-
    first apex; MECE grouping — mutually exclusive, collectively
    exhaustive; SCQA situation-complication-question-answer;
    vertical: every level must raise-and-answer the next question
    of the level above)
  - Diátaxis (Procida), diataxis.fr — T1 production framework
    (explanation quadrant fetched 2026-11-23: understanding-
    oriented; "can you tell me about…"; make connections, provide
    context and why, admit alternatives/opinion, and the counter-
    rule: keep explanation closely bounded — it absorbs other
    doc-types if unfenced)
  - Google, Technical Writing One & Two — T1 official curriculum
    (fetched 2026-11-23: define audience + what they know/need;
    state document scope and prerequisites up front; consistent
    terminology; unambiguous pronouns; active voice; one topic per
    paragraph; break long topics into sections; big-picture
    illustration before detail)
  - ISO 24495-1:2023 "Plain language — Part 1: Governing
    principles and guidelines" — T1 standard (verified 2026-11-23:
    the metric is "readers get what they need, find it, understand
    it, use it" — explicitly NOT mechanical readability formulas)
  - plainlanguage.gov / US Plain Writing Act 2010 — T1 (plain
    language is audience-relative law, not style preference)
  - Gopen & Swan, "The Science of Scientific Writing", American
    Scientist 78(6):550-58, 1990 — T0 (readers have fixed
    expectations about WHERE material lands: topic position =
    context/old information, stress position at clause end =
    emphasis/new information; subject and verb adjacent; one unit
    of discourse, one function)
  - Williams & Bizup, "Style: Lessons in Clarity and Grace" —
    T0 (characters as grammatical subjects, actions as verbs;
    nominalizations hide actors; cohesion = manage given→new)
  - Zinsser, "On Writing Well", 1976 — T1 (clutter is the disease:
    strip every word doing no work)
  - LeFever, "The Art of Explanation", 2012 — T1 (explanation =
    lowering the cost of understanding; context first — "why care"
    before "how it works"; package new ideas onto what the reader
    already holds)
  - Heath & Heath, "Made to Stick", 2007 — T1 (curse-of-knowledge
    popularization + SUCCESs; concrete > abstract)
  - Gawande, "The Checklist Manifesto", 2009 — T1 (checklists are
    omission-catchers for complex work — the completeness
    instrument's precedent)
  - Ericsson & Simon, "Protocol Analysis: Verbal Reports as Data",
    1984/1993 — T0 (think-aloud: comprehension is observable only
    by making the reader externalize it)
  - AHRQ Health Literacy Universal Precautions Toolkit, 2nd ed.,
    2015 — T1 (teach-back: reader restates in own words;
    verification of understanding is the communicator's
    responsibility; found: 40-80% of told information is forgotten
    immediately, ~half of what's retained is retained WRONG)
  - Tufte, "Visual Explanations", 1997, ch. "Visual and
    Statistical Thinking" — T0-adjacent analysis (Challenger:
    Morton Thiokol's 13 faxed charts held the right data but
    never answered the decision question — damage vs temperature
    was scattered, never placed on one causal axis. Caveat:
    Tufte's own reconstruction is contested — Online Ethics case
    notes his damage index omits real failure magnitudes — the
    durable rule is "evidence must answer the question actually
    being decided", not Tufte's specific chart)
  - US House T&I Committee final report on the Boeing 737 MAX,
    2020; JATR report Oct 2019; Endsley testimony Dec 2019 — T1
    failure canon (FAA granted Boeing authority to remove MCAS
    from the flight crew manual on the assumption it was
    "completely transparent to the flight crew"; pilots had no
    mental model of a system that could fly the plane into the
    ground — an omitted part was fatal)
  - Day & Gastel, "How to Write and Publish a Scientific Paper" —
    T1 (IMRaD convention)
  - IHI SBAR toolkit — T1 convention (situation-background-
    assessment-recommendation for bounded briefs)
coverage-manifest: [purpose→ordering decision table (teach /
  inform / decide / act / reference), the reader contract
  (scope+audience+prerequisites up front), the coverage ledger —
  enumerate before drafting, complete or explicitly defer, the
  MECE partition rule for sections, the orphan-reference rule +
  the bounded-neighbor ("touching things") rule, layering and the
  expert skip-path, line-level rules (topic/stress position,
  character-as-subject, one function per unit), the formats table
  (IMRaD / SCQA pyramid / inverted pyramid / BLUF / SBAR /
  Diátaxis explanation / glossary / FAQ) with when-each-fits,
  validation instruments (teach-back, cold-reader probe,
  think-aloud, pre-flight checklist), failure canon (Challenger,
  737 MAX MCAS, seductive-details, expert-authored docs)]
boundary: the reader-side mechanisms these rules serve live in
  explanation/reader-cognition.md — cite them, don't restate. Does
  NOT cover: visual/diagram design (→ ui/visual-principles.md),
  verifying a produced report with LLM judges (→ agent-ops/
  judge-canon.md), fictional/narrative explanation (→ fiction-
  craft/), spoken explanation and slide design (unresearched —
  log to gaps.md if needed), domain-specific reporting formats
  (incident postmortems, financial reports — log if needed).
---

# Report-craft — the applied canon for complete-but-simple
# explanations

The target artifact: a report on some subject (a system, a flow, a
concept, an event) that a reader with a stated background can follow
end-to-end — every load-bearing part covered, every part that
touches another explained properly, no section skimmable.

The rules below are ordered as a pipeline: contract → inventory →
structure → cross-references → line → validate.

## 1. First decision — what is this report FOR (ordering follows purpose)

The ordering is chosen, not defaulted. Different purposes need
different spines:

| Purpose | Reader's question | Ordering | Format precedent |
|---|---|---|---|
| Understand / learn | "Tell me about X — how does it work?" | Dependency order: anchors and prerequisites first, then the system built up part by part | Diátaxis explanation; textbook chapter; teaching order |
| Inform / brief | "What happened? What do I need to know?" | Answer first, then detail in decreasing importance | Inverted pyramid (journalism); BLUF |
| Decide | "What should we do?" | Situation → complication → question → answer; options under a stated conclusion | Minto SCQA pyramid |
| Act | "How do I do Y?" | Steps in execution order, each a verifiable action | How-to guide; SOP |
| Recommend under constraint | "Here's the situation — what now?" | Situation → background → assessment → recommendation | SBAR |
| Report findings | "What was found and is it right?" | Introduction → methods → results → discussion | IMRaD |
| Look up | "What does term/part W mean?" | Alphabetized/topic-keyed entries, self-contained | Glossary; reference doc; FAQ |

**The common failure:** a "tell me about X" ask written as an
inverted pyramid (answer first, then trivia) — the reader gets the
conclusion with no model to hold it. For explanation asks, the
spine is the DEPENDENCY GRAPH of the subject, not the author's
knowing order.

## 2. The reader contract — written at the top of the report

Google TW One / ISO 24495-1: before content, state in a line or
two:

- **Who this is for** — assumed starting knowledge, named
  concretely ("assumes you've used a terminal, no distributed-
  systems background"), never "general audience" (that audience
  doesn't exist — expertise reversal).
- **What it covers** — the scope fence: what IS the subject's
  boundary.
- **What it deliberately skips** — exclusions with pointers.
- **Why it matters / what you'll be able to do after** —
  LeFever's context-first: comprehension costs effort; give the
  reason to pay it before charging.

The contract is also the completeness checklist's frame: "complete"
means complete *within the declared scope* — an unstated scope
makes completeness unmeasurable.

## 3. The coverage instrument — completeness is built, not felt

This is the discipline under "don't miss any part". Completeness
never comes from writing a lot; it comes from inventorying the
subject BEFORE drafting and reconciling after.

**Step 1 — enumerate the subject's structure (the coverage
ledger).** From the domain, not the draft:

- every named **part/entity/component** in the subject
- every **step/stage/transition** in the flow — a flow explained by
  "what happens" that skips "how control/data moves between
  stages" has a hole between every pair of stages
- every **actor** — who/what initiates, decides, consumes
- every **entry/exit and edge case** — where the flow starts, where
  it can end early, what failure looks like

**Step 2 — partition MECE** (Minto): sections mutually exclusive,
collectively exhaustive over the ledger. Overlap between sections
= the reader meets the same thing twice with possible
contradictions; a gap = a fabricated hole (reader-cognition §2).

**Step 3 — reconcile both directions** before shipping:

- every ledger item → covered in a section, or **explicitly
  deferred** ("auth internals are out of scope — see X"); deferred
  items are still named so the reader knows the shape of the hole
- every section → a ledger item; a section with no ledger item is
  seductive-detail bait (reader-cognition §7)

**Step 4 — checklist, not memory** (Gawande): the ledger lives on
paper/disk and gets ticked — this is the proven instrument for
omissions in complex work, and an agent can carry it as a manifest
beside the draft.

## 4. The touching-things rule — neighbors get explained, bounded

The user's rule, canonized: when part A of the subject touches
external thing B, B is explained **to the depth the touch-point
requires** — never name-dropped, never fully absorbed.

- **Orphan-reference rule:** every term, system, or concept that
  appears must be defined at or before first use, or carry an
  explicit pointer ("see §7 / external doc"). A name the reader
  can't resolve is a hole they fill by fabrication
  (reader-cognition §2).
- **The bounded box:** a touched neighbor gets a small self-
  contained explanation — what it IS, what role it plays AT THIS
  TOUCH-POINT, and the one property of it that makes A's behavior
  make sense — then a pointer for the rest. Diátaxis: "make
  connections" is required; "keep explanation closely bounded" is
  the counter-rule. The neighbor's whole spec is a hyperlink, not
  a section.
- **Depth test:** the reader must be able to predict what A does
  next without the box feeling like a cliff. If removing the box
  leaves a question the main text can't answer, the box is too
  thin.
- **Glossary discipline:** recurring terms get one canonical
  definition; the text uses terms *consistently* (Google TW — one
  name per thing, always; synonyms for elegance create phantom
  entities).

## 5. Structure and line — the mechanics of "simple"

**Layering (expertise reversal, reader-cognition §6):**
summary paragraph → main explanation → detail blocks/appendix.
Each layer self-contained at its depth; deeper layers opt-in.
The expert skips down the spine; the novice reads every layer.

**Section mechanics (Mayer segmenting + signaling):**
- sections = working-memory checkpoints; each opens saying what it
  covers (the section's own mini-contract)
- one topic per paragraph; lead sentence = the paragraph's claim
  (Google TW)
- transitions state the JOINT between sections — "that covers the
  parts; now the flow that connects them" — a chain, not a pile
  (given-new at document scale, reader-cognition §4)

**Sentence mechanics (Gopen & Swan; Williams):**
- **Topic position** (sentence start) holds old information /
  context — connect to what the reader just learned
- **Stress position** (sentence/clause end) holds the new,
  emphatic content — the point lands where emphasis lands
- Subject and verb adjacent; **the doer is the subject, the action
  is the verb** — "the scheduler retries the job", not "a retry
  of the job is performed by the scheduler" (nominalizations hide
  actors)
- One discourse unit, one function: don't interleave results into
  the mechanism description

**Plain language (ISO 24495-1 / plainlanguage.gov / Zinsser):**
- the standard's success test is reader-side: can they *find* it,
  *understand* it, *use* it — readability formulas (Flesch etc.)
  are explicitly NOT the metric
- clutter is the disease: every word doing no work goes
- jargon: unavoidable terms get defined at first use; avoidable
  ones get replaced with the everyday word

## 6. The formats table — pick by purpose, state why

(See §1 for the ordering logic behind each.)

| Format | Shape | Use when |
|---|---|---|
| Teaching order | dependency graph → built-up explanation | "explain X to me" — the report skill's default |
| Inverted pyramid / BLUF | conclusion → supporting detail → background | status reports, incidents, exec briefs |
| SCQA pyramid (Minto) | shared context → the complication → the question → the answer | recommending a decision to a busy reader |
| IMRaD | intro → method → results → discussion | research/findings reports where method auditability matters |
| SBAR | situation → background → assessment → recommendation | bounded operational briefs |
| Diátaxis explanation | bounded topic, discursive, connections + context + alternatives | conceptual understanding, no action attached |
| Glossary / reference | self-contained keyed entries | term- and part-lookup |
| FAQ | question-keyed answers | reader questions are enumerable and known |

Mixing spines inside one report is legal ONLY by section — a
BLUF summary over a teaching-order body is standard; alternating
ordering mid-flow is a wave break.

## 7. Validation — comprehension is measured, not asserted

The explainer cannot grade their own explanation (curse of
knowledge removes ~half the gap at best — reader-cognition §1).
Instruments, cheapest first:

- **Self-explanation pass** (Chi; the Feynman protocol): re-explain
  each section in plainer words than the draft; every stall,
  jargon-import, or hand-wave is a coverage hole — fix the draft,
  not the summary
- **Coverage reconciliation** (§3): ledger ↔ draft, both directions
- **Cold-reader probe:** a reader (or a cold context with NO author
  knowledge) restates the flow in their own words — teach-back
  (AHRQ). Where the restatement diverges is where the report is
  wrong. 40-80% of told material is forgotten immediately and half
  the rest is retained wrong — assume divergence until measured
- **Think-aloud** (Ericsson & Simon): the reader narrates
  comprehension at each section boundary; stalls localize the
  break
- **Pre-flight checklist:** contract stated? ledger reconciled?
  every term defined-or-pointed? every touching neighbor boxed?
  expert skip path exists? The checklist IS the deliverable's
  final gate (Gawande).

For an agent-authored report: the teach-back is a second context
with only the draft — and it inherits the judge-reliability
ceiling (~73-78% zero-shot agreement; agent-ops/judge-canon.md).
Use it to find holes, never to certify none exist.

## 8. Failure canon — what explanations die of

| Failure | Case | The lesson |
|---|---|---|
| Evidence present, question unanswered | Challenger (Tufte 1997): engineers faxed NASA 13 charts of O-ring data; damage-vs-temperature was scattered across tables, never on one causal axis; launch proceeded, 7 dead. (Tufte's reconstruction is itself critiqued — the rule survives: the display didn't answer the decision question) | Completeness of DATA ≠ completeness of ANSWER. The report must assemble what the reader needs into the shape of their question |
| The omitted part | 737 MAX (House T&I 2020; JATR 2019): MCAS removed from the crew manual as "completely transparent to the flight crew"; pilots had no mental model for a system that could command repeated nose-down trim; 346 dead | An unexplained part isn't neutral — it's a landmine inside the reader's model. "It usually doesn't matter" is exactly when it must be explained |
| Interesting ≠ load-bearing | Harp & Mayer 1998: seductive details cut main-idea recall; labels don't fix them | Completeness means every load-bearing part — not every known fact. Dumping knowledge is a coverage failure in disguise |
| Written by experts, read by novices | Curse of knowledge + expertise reversal: the default state of technical documents | Audience calibration and the skip-path are structural requirements, not polish |
| Fluent, plausible, wrong | Processing fluency (corpus: psychology/): smooth prose FEELS understood — fluency masks gaps | A report that reads well can certify nothing. Validation is §7 instruments, not re-reading |

## 9. What the canon doesn't answer

- Optimal section length and layer depth for arbitrary subjects —
  unmeasured; convention only.
- Whether the touching-neighbor box should be inline vs sidebar vs
  footnote — house style, not canon.
- Spoken/visual explanation and slide craft — unresearched.
- Automated completeness-checking of drafts against a domain
  model — no canon; the coverage ledger is the closest instrument.
- These are gap-log candidates (`gaps.md`) if a real run needs them.
