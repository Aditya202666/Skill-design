---
topic: psychology/perception-cognition-emotion
sources: [Cowan magical-number-4 (2001), Sweller cognitive load theory, Treisman feature-integration theory, Rensink change-blindness studies, NN/g banner-blindness + visual-hierarchy research, Kahneman dual-process (Thinking Fast and Slow — flagged simplification), Norman Emotional Design (visceral/behavioral/reflective), Deci & Ryan Self-Determination Theory, Fogg Behavior Model, Zeigarnik effect, goal-gradient (Hull/Kivetz)]
last-verified: 2026-11-16
coverage: [perception (bottom-up vs top-down, perceptual set, change blindness, banner blindness, visual search preattentive attrs, signal-vs-noise), cognition (working memory 4 chunks, cognitive load 3 types, dual-process caveats, mental models, recognition-vs-recall), emotion (Norman 3 levels, peak-end, aesthetics-emotion loop), motivation (SDT autonomy/competence/relatedness, Fogg model, Zeigarnik, goal-gradient, endowed progress), each mechanism -> design consequence]
boundary: mechanisms only — the applied interface rules live in ui/visual-principles.md; clinical/therapeutic psychology and personality typologies excluded (not evidence-based); dual-process is a useful simplification, not literal brain architecture — don't overclaim it
---

# Human factors — perception, cognition, emotion, motivation

The foundational layer beneath `ui/visual-principles.md`: WHY humans
perceive, think, feel, and act as they do. The ui file holds the
applied rules; this file holds the mechanisms those rules serve.
Every design element should trace to a mechanism here — form follows
psychological function, never the reverse.

## 1. Perception — we see what we expect, not what's there

| Mechanism | What it means | Design consequence |
|---|---|---|
| **Bottom-up vs top-down** | Perception combines raw input (bottom-up) with expectation/concept (top-down). Familiar patterns are seen faster; novel ones must be learned | Convention (Jakob's law) is cheap cognition — users "see" standard patterns pre-decoded |
| **Perceptual set** | We perceive what we're prepared to perceive; context biases interpretation | First impression frames everything after; onboarding and empty states teach the perceptual set |
| **Change blindness** | We don't notice changes outside focused attention — even large ones (Rensink: ~50% miss a gorilla-scale change) | Never rely on a change the user isn't watching for: confirm saves/deletes/loads explicitly; don't move targets between renders |
| **Banner blindness** | Users have learned to ignore banner-shaped content (NN/g empirical) | Anything that looks like an ad gets ignored — critical info never wears ad clothing |
| **Preattentive attributes** | Color, size, orientation, motion, enclosure are processed BEFORE attention in <200ms (Treisman feature integration) | Hierarchy tools that work preattentively (size, contrast, grouping) beat ones requiring search; but preattentive ≠ pre-decoded — meaning still needs a signifier |
| **Signal vs noise** | Perception is signal detection: sensitivity vs criterion tradeoff | Every added element raises the noise floor; minimalist design (heuristic 8) is perception hygiene, not aesthetics |

## 2. Cognition — working memory is smaller than everyone thinks

| Mechanism | What it means | Design consequence |
|---|---|---|
| **Working memory ≈ 4 chunks** (Cowan 2001 — supersedes Miller's 7±2) | ~4 items held, not 7; each "chunk" can be a group | Chunk aggressively; never make users carry >4 concepts across a step; progressive disclosure exists because of this number |
| **Cognitive load — 3 types** (Sweller) | Intrinsic (the task itself — can't remove, only sequence), extraneous (bad design adds — REMOVE), germane (schema-building — support) | Every element earns: does it reduce extraneous load? Sequence intrinsic load (hard steps later, after scaffolding); support germane load with examples/progress |
| **Dual-process caveat** (Kahneman S1/S2) | Fast intuitive vs slow deliberate processing — useful simplification, not literal anatomy | Design for BOTH: intuitive path must work (S1), deliberate path must be possible (S2 — the "view source/details" escape). Don't force deliberation where intuition suffices, don't exploit intuition where stakes are high |
| **Mental models** (Norman) | Users act on their internal model of how things work — built from every OTHER product they've used | The system image (what they see) must match their model; mismatches cause "it's broken" reports that are really design bugs |
| **Recognition > recall** | Recognition is far cheaper than recall (already heuristic 6 — the mechanism) | Keep options visible; never make users remember values from another screen; labels beat memory |
| **Learned helplessness** | Repeated unexplained failure → users stop trying | Every error must explain itself + offer recovery; unexplained failures train abandonment |

## 3. Emotion — the aesthetic-usability loop, mechanized

Norman's three levels — a design can succeed at one and fail another:

- **Visceral** (appearance, first 50ms) — aesthetic-usability effect
  lives here: beauty creates tolerance AND masks problems in testing.
  Serve it with craft, never with it alone.
- **Behavioral** (pleasure of use) — feedback speed, error-freedom,
  flow. This is where "it just works" is manufactured: Doherty
  threshold, constraints preventing errors, immediate feedback.
- **Reflective** (meaning, self-image, story) — "this makes me look
  competent / this aligns with who I am." The level brands live on;
  also where dark patterns hide — manipulation of reflection is the
  ethical line.

Supporting mechanisms:
- **Peak-end rule** — remembered by peak + ending, not average:
  design the success state and the final step deliberately.
- **Aesthetic-usability caveat** — beauty masks usability problems
  during testing too; pretty prototypes get gentler reviews. Pair
  every visual pass with a heuristic pass.
- **Emotional contagion of friction** — frustration compounds: one
  unexplained error poisons the whole session's emotional residue.

## 4. Motivation — why users start, continue, quit

| Mechanism | What it means | Design consequence |
|---|---|---|
| **Self-Determination Theory** (Deci & Ryan) | Sustained motivation needs autonomy + competence + relatedness | Give control (undo, choices), make progress visible (competence), connect to purpose/context (relatedness). Remove any one and motivation decays |
| **Fogg Behavior Model** | Behavior = motivation × ability × prompt — all three required at once | High motivation can't overcome impossible UI (raise ability); perfect UI can't create motivation (supply the prompt/reason). Diagnose WHICH factor is missing before "fixing" UX |
| **Zeigarnik effect** | Unfinished tasks are remembered better than completed ones | Progress indicators exploit it legitimately (goal-gradient); abuse it and it's a dark pattern — unfinished-feeling forever = manipulation |
| **Goal-gradient + endowed progress** | Effort increases near the goal; pre-started progress helps | "3 of 5 done" and pre-filled first steps; show the end from the start |
| **Variable reward caution** | Intermittent reinforcement builds habit — and addiction | Legitimate in engagement design, unethical in task-completion flows. The line: does the loop serve the user's goal or extract attention? |

## 5. The core claim — form follows psychological function

A UI element is correct when it serves a named mechanism:

- Primary button placement → Fitts + Von Restorff + goal-gradient
- Error message design → recognition-over-recall + learned-
  helplessness prevention + peak-end (the ending matters)
- Empty state → Zeigarnik-adjacent onboarding + SDT competence
- Loading skeleton → change-blindness management + perceived
  performance (Doherty)
- Color semantics → preattentive processing + signal-vs-noise +
  never-alone redundancy

"It looks good" is a visceral claim only. "It works psychologically"
requires the mechanism named. When a design decision can't name its
mechanism, it's decoration — beautiful maybe, but not design.
