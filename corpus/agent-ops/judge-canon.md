---
domain: agent-ops
topic: judge-canon — LLM-as-judge reliability: named biases, the
  protocols that counter them, and the honest ceiling of any
  judge-built instrument
last-verified: 2026-11-22
sources:
  - Zheng et al., "Judging LLM-as-a-Judge with MT-Bench and Chatbot
    Arena", NeurIPS 2023 (arXiv 2306.05685) — T0
  - Wang et al., "Judging the Judges: A Systematic Study of Position
    Bias in LLM-as-a-Judge", 2024 (arXiv 2406.07791) — T0
  - Fein et al., "LitBench: A Benchmark and Dataset for Reliable
    Evaluation of Creative Writing", EACL 2026 (arXiv 2507.00769)
    — T0
  - Gu et al., "LLMs-as-Judges: A Comprehensive Survey on LLM-based
    Evaluation Methods", 2024 (arXiv 2412.05579) — T0 survey
  - "Pairwise or Pointwise? Evaluating Feedback Protocols for Bias
    in LLM-Based Evaluation", 2025 (arXiv 2504.14716) — T0
  - PandaLM swap→tie protocol; PARIS pairwise ranking — T1, via
    PMC13237853 survey
  - v1 internal primaries: forge2 s0-verdict.md (flip-rate 0,
    weak-anchor finding); lessons-transfer #17 (same-model councils
    = correlated priors), #19 (conformance-capture) — T0-internal
coverage-manifest: [bias→countermeasure map (position, verbosity,
  self-enhancement, authority, distractor-gaming), order-swap +
  flip-discard protocol and its PandaLM precedent, pointwise-first
  ordering rationale, anchor-quality rule, contamination protocol,
  atomic-question-over-holistic-score rule, calibration-as-weight
  loop, the ~73–78% zero-shot ceiling]
boundary: LLM-judge canon for TEXT evaluation — does not cover
  human-reader psychology (→ fiction-craft/reader-measurement.md),
  multi-agent deliberation protocols (→ decisions/deliberation.md),
  or benchmark construction detail beyond what the protocols need.
  Vendor-specific judge quirks are out of scope by design.
---

# Judge-canon — the reliability layer under every cold context

Any instrument built on "a fresh context judges the text" inherits
the measured failure modes of LLM evaluation. This file maps each
failure to the counter the engine must carry — most of forge2's
protocol turns out to be textbook-aligned; the file says *why*.

## 1. The measured ceiling first (calibrate expectations)

LitBench (2025, creative-writing pairs, human preference labels):
the best off-the-shelf zero-shot judge reached **~73% agreement**
with humans; trained reward models reached **~78%**. Zero-shot
creative-quality judging has a hard ceiling — no prompt makes it a
ground truth.

**Consequence (operational):** no instrument may emit a quality
verdict. Instruments ask *checkable, quotable, atomic* questions
(dead zone? confusion rows? which do you want next?) whose answers
are falsifiable against the text. Aggregate "how good" is decided
only by the author — the calibration loop exists because the 73%
ceiling cannot be prompted away.

## 2. The bias table — name, evidence, counter

| bias | evidence (source) | counter (protocol) |
|---|---|---|
| **position** — favors whichever answer sits first; best judge consistent only ~60% on near-tie pairs | Zheng 2023; Wang 2024 (~80k instances: systematic, not noise) | **order-swap ×2 + flip-discard**: run both orders; a flipped verdict = unknown, never signal. PandaLM's swap→tie is the same protocol — forge2 implements it already. |
| **verbosity** — longer = "better"; repetitive-list attack fooled 2/3 judges ~90% | Zheng 2023 | never ask "better/longer"; ask quotable questions where length can't substitute; anchors position-matched (a 3k scene vs a 6k scene rigs the verdict) |
| **self-enhancement / familiarity** — favors its own or its corpus's output | Zheng 2023 | anonymize: Passage A / Passage B, never "engine vs published"; the writer never sees which anchor it's compared to |
| **authority** — "published = strong" assumed | survey canon | the anchor rule: anchors must be *craft-strong* AND position-matched; a weak anchor makes the verdict weak evidence (S0 finding 2 — ATG ruled translationese) |
| **distractor-gaming** — surface features flip pairwise prefs 35% vs 9% absolute | 2025 distracted-eval paper | **pointwise first**: per-passage want-next before the pairwise — a both-weak pair is noise, not signal. forge2's ordering already encodes this. |
| **correlated priors** — same-model fan-out shares blind spots | LT #17 (v1: ~9–11 spawns/chapter all missed the same classes) | exactly two cold contexts, never a council; diversity comes from coldness, not headcount |

## 3. The contamination protocol

An instrument's value is its ignorance. Any intent, plan, canon,
pins, or config in a cold context = the reading measures
conformance-to-intent, not experience.

- Intent-stripped by *construction*, not by instruction — the context
  is built with only the draft (+summaries mid-book) and nothing else.
- `PROBE-CONTAMINATED` is a run failure reported with provisional
  verdicts — detection is by self-report (procedural, named as such).
- The intent-vs-report gap is the data; never reconcile it.

## 4. Atomic beats holistic — the question grammar

Zheng + survey + LitBench all point the same way: holistic scores
are noisier and more gameable than decomposed checks.

- Ask **one falsifiable question** per probe ("quote the line that
  prices failure") — quote-or-it-didn't-happen grounds the verdict
  in text, not impression.
- **No scores, no rubrics.** Scoring-bias research (2025): rubric
  format itself shifts outcomes; forge2's "detect, never grade"
  rule is the aligned posture — findings, never numbers.
- A verdict that can't name its evidence rows is an allegation,
  not a finding.

## 5. Calibration — the only standing fix for the ceiling

Since ~25–30% judge-human disagreement is structural, the weight of
each instrument must be *earned against the human*, continuously:

- Per author grade, score each instrument: did dead-zones/unpriced/
  flat/confusion/discrimination/window findings track the grade?
- 2–3 graded chapters of tracking → the instrument's verdicts stand
  alone in the QUALITY-SIGNAL. A non-predictor demotes to a
  calibration caveat.
- **Flip condition** (stated, owned): if no instrument tracks across
  2–3 graded chapters, the honest fallback fires — human-read gate
  or publish-and-measure. The calibration loop is the kill-switch
  for a dead sensor fleet.
- An instrument with zero findings AND no author grades for 3+
  chapters is a dead sensor — say so; a clean record with no ground
  truth is silence, not safety.

## 6. Honest limits

- The protocols manage *known* biases; unknown ones remain. Order-
  swap kills position bias measured on MT-Bench-style tasks — fiction
  passages may carry biases the studies didn't isolate.
- ~73–78% agreement ceilings are measured on story *preferences*;
  atomic fault-detection (did the page price the stake?) plausibly
  runs higher but is unbenchmarked in-fiction — v1's S0 agreement
  table (4/5+9 reproduction) is the engine's own first datapoint.
- Trained reward models beat zero-shot judges — but shipping a
  trained judge is out of scope for a skill-based engine; the
  calibration loop is the in-scope substitute.
