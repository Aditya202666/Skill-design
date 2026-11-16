---
domain: fiction-craft
topic: easy-language — the readability/fluency canon for fiction a
  tired phone-reader must parse: the comprehension cliff, the five
  load mechanics with their numbers, and the derived formula card
  for "very easy, simple language" that still reads like a novel
last-verified: 2026-11-24
sources:
  - American Press Institute readability corpus (410 newspapers) —
    T0-trade, carried in reference-library/prose-craft/line-energy.md
    §1: the sentence-length ↔ comprehension table
  - Flesch, "A new readability yardstick", Journal of Applied
    Psychology 32(3), 1948 — T0-trade (the formula; mass-market
    fiction lands grade ~6–8)
  - Gibson, Dependency Locality Theory (1998/2000) — T0, carried in
    line-energy §1: integration cost grows with distance between
    dependents → subject-verb gap rule
  - Karlsson, clause-embedding corpus work — T0, carried in
    line-energy §1: natural texts almost never exceed nesting
    depth 2; readers reliably fail at depth 3
  - Cowan 2001 (~4 chunks) / Haviland & Clark 1974 (given-new) /
    Ariel Accessibility Theory / Zwaan & Radvansky event-indexing /
    Arnold et al. 2000 pronoun competition / Christianson et al.
    2001 good-enough processing / Stewart, Holler & Kidd 2007 —
    T0, all carried in line-energy §2–§5 with their rules
  - Paivio, Dual-Coding Theory — T0 (concrete material processed
    faster, retained better; imageability → memory + emotion)
  - Reber, Schwarz & Winkielman, "Processing Fluency and Aesthetic
    Pleasure", PSPR 8(4), 2004 — T0, already in corpus
    (line-coherence §1: fluency → judged quality AND pleasure —
    easy parse is *felt as* better writing, not merely easier)
  - Rayner eye-tracking reviews — T0, carried in line-energy §5:
    rare words pull longer fixations; frequency effect
  - Csikszentmihalyi flow — T0 canon (challenge ≈ skill balance;
    cited in attention-emotion.md §1 — parse effort spends the
    attention the story needs)
  - Provost sentence-length monotony demo / Gardner frigidity test —
    T1 craft canon, carried in line-energy §4
  - reference-library/prose-craft/line-energy.md — T0-internal
    (LE-1…LE-38, the full applied rule bank this file indexes)
  - webnovel-forge engagement-rnd/07 — T0-internal (run-2's
    comprehension-tax taxonomy: premise-withheld, ambiguous
    referents, telegraphic fragments, unattached narration, cold
    topic-cuts, unparseable metaphor, fused payload)
coverage-manifest: [the comprehension-cliff numbers and their
  derived sentence bands, the five load mechanics with thresholds
  (WM chunks, SV gap, nesting, fronted clauses, referent
  accessibility), given-new and the stress position, fluency→
  pleasure as the "simple reads better" mechanism, concreteness +
  word-frequency rules, rhythm variance as a band-not-constant, the
  assembled formula card, what simplicity is NOT (primer-flat,
  tell-everything, texture-stripped)]
boundary: PROSE READABILITY for fiction — the full greppable rule
  bank is reference-library/prose-craft/line-energy.md (LE-1…LE-38,
  this file is the mechanism + number digest a skill author needs);
  topical flow between sentences lives in fiction-craft/
  line-coherence.md; comprehension of *content* (coverage,
  sequencing) lives in explanation/reader-cognition.md. Does NOT
  cover: MTL/fan-translation register conventions (T1 trade —
  the audience trained on literal translations tolerates and
  expects simpler syntax, but no academic canon exists),
  readability-formula validity debates beyond the summary caveat,
  or non-English syntax.
---

# Easy-language — simple prose as an attention budget, not a style choice

"Easy language" is not dumbing down; it is *spending the reader's
processing budget on the story's model instead of on the parse*.
The mechanism: attention is finite and wanders 20–40% of reading
time anyway (attention-emotion §1) — every unit of parse-tax is a
unit not spent on situation-model, anticipation, and feeling.
Reber et al. (2004) supply the bonus: fluent processing is *felt
as* quality — easy prose is judged better, not merely easier.

## 1. The comprehension cliff — the load-bearing numbers

The American Press Institute corpus (410 newspapers) found a near
one-to-one coupling between average sentence length and reader
comprehension:

| avg sentence length | reader comprehension |
|---|---|
| ≤ 8 words | ~100% |
| 14 words | ~90% |
| ~20 words | ~80% |
| 28 words | ~50% |
| 43+ words | < 10% |

The cliff halves comprehension between 14 and 28 words and
collapses past 40. Mass-market fiction sits at Flesch grade ~6–8,
a ~12–15-word average — the register a tired reader on a phone
actually parses. **The target this research licenses: ~12–15 words
average, and no routine sentence past ~25.**

## 2. The five load mechanics — each with its number

| mechanic | threshold | the rule |
|---|---|---|
| working memory | ~4 chunks (Cowan) | **one idea per sentence** — a sentence making the reader hold >4 open items gets re-read or skimmed |
| dependency distance | ≤ ~6 words (Gibson DLT) | keep the subject within ~6 words of its main verb — interposed material burns the buffer ("Kessa finally saw the clerk" not "Kessa, who had waited all morning in the cold queue, finally saw the clerk") |
| clause nesting | depth ≤ 2 (Karlsson) | a clause inside a clause inside a clause fails — depth-3 center-embedding is where readers reliably lose the thread |
| fronted clauses | ≤ 1 per sentence (open-clause burn) | each unclosed fronted clause holds a working-memory slot; "While X, because Y, he…" is two slots spent before the subject |
| referent accessibility | fullness ∝ distance (Ariel) | pronoun for hot referents (≤ ~2 sentences), short name for warm, name + one attribute for cold (≥ 1 scene break or ~1 page) — a cold name under a bare pronoun is a silent wrong-parse |

Two adjacent mechanics with their own files: **given→new ordering**
(each sentence opens on the known, lands the new at the stress
position — line-coherence §4) and **topical continuity** (the
sentence's aboutness chains — line-coherence §2–§6). Easy-language
owns the *within-sentence* budget; those files own the chain.

## 3. Concrete before abstract — and the evidence order

Paivio dual-coding: concrete material is processed faster and
retained better; imageability couples to memory and emotion. Two
derived rules:

- **Lead with the concrete, land the abstract.** "Her hands
  wouldn't stop shaking. Despair, then — total." beats "Her
  despair was total — her hands wouldn't stop shaking" — the
  situation model grounds the entity before evaluation attaches
  (LE-23). Abstract-before-evidence makes the reader hold an
  unanchored evaluation.
- **Metaphors pay import tax.** Each vehicle imports foreign
  entities into the topical stream (line-coherence §5's
  vehicle-import churn) — and a metaphor the reader must re-parse
  is a parse-failure, not a decoration (run-2's T6 class: "the
  column marked *things that do not care*" was named in the
  author's "not making sense" flag). In easy register, one vehicle
  per sentence max, and it dies in its own sentence.

## 4. Common words, earned rare words

Word frequency: common words are recognized faster (classical
frequency effect; Rayner reviews — rare words pull measurably
longer fixations). Rules:

- Default to the common word where it carries the meaning.
- A rare/distinctive word is a *spend*: it buys precision or
  texture at the price of a fixation — and repetition doubles the
  price (LE-26: a distinctive word echoed within ~1 page reads as
  carelessness unless it's a marked motif).
- Terms before meaning is a forbidden inversion (run-2's T2:
  "Starnight", "house greens" parsed wrong because the gloss came
  after) — **coined/specialized vocabulary is glossed at first
  touch or not used**.

## 5. Rhythm is a band, not a constant

Uniform length habituates (Provost's demo — the mechanism is the
same automatization as felt-faults): **vary sentence length inside
the easy band** — the formula is a range with variance, not a
fixed shortness.

- **The easy band:** most sentences 8–18 words; a long line may
  run to ~25 when the beat is calm; spikes and turns go *short*
  (<10 words; shape-matching is a craft convention readers
  register, not a comprehension law — mark it honestly).
- **Fragments** are legal where the antecedent is on the same or
  previous line (run-2's T3: telegraphic fragments that force
  reconstruction are a comprehension-tax class — the fragment
  must be *completable without assembly*).
- No ≥4 consecutive sentences in the same ~5-word band (LE-C19).

## 6. Paragraph and screen mechanics

- **Paragraphs ≤ ~3–4 sentences** for the phone screen (TUNE —
  trade convention; the mechanism is segmenting: a paragraph break
  is a working-memory checkpoint, Mayer's segmenting principle).
- **One beat per paragraph** — fused payloads bury the load-bearing
  line inside description (run-2's T7).
- **Every description block enters through a perceiver** — gaze,
  touch, or declared thought; unattached narration reads as
  teleporting (run-2's T4).

## 7. The formula card — what "easy" means operationally

| variable | target | source |
|---|---|---|
| average sentence length | ~12–15 words | API cliff + Flesch 6–8 band |
| routine sentence cap | ~25 words | the 28-word half-comprehension point |
| action/panic/dialogue cap | ~15–20 words | steep-cliff + register convention |
| absolute cap | ~40 words | <10% comprehension — lyric peaks only, marked |
| subject–verb gap | ≤ ~6 words | Gibson DLT |
| nesting depth | ≤ 2 | Karlsson |
| fronted clauses | ≤ 1 | open-clause burn |
| one idea per sentence | always | Cowan ~4 chunks |
| pronoun after antecedent | ≤ ~2–3 sentences, no live competitor | Ariel + Arnold |
| cold referent re-entry | name + 1 attribute | event-boundary eviction (Zacks) |
| paragraph length | ≤ ~3–4 sentences | segmenting (TUNE) |
| same-band runs | < 4 sentences | Provost/LE-C19 |
| distinctive-word echo | > ~1 page apart | Rayner/LE-26 |
| new terms | gloss at first touch | run-2 T2 |

A skill enforcing this card gets "very easy language" as a
*checkable property* — each row is a count or a span a
checker/drafter can execute, not a vibe.

## 8. What easy is NOT — the three counterfeits

1. **Primer-flat** — uniform shortness, no valence movement, no
   foregrounding. The inverted-U applies to syntax too: zero
   variation is its own automatization (felt-faults §7).
2. **Tell-everything** — easy language is about *parse cost*, not
   about replacing simulation with labels. The show/tell
   selection stands (LE-28): loaded beats still embody; "easy"
   governs HOW the simulation is phrased, never WHETHER it runs.
3. **Texture-stripped** — concreteness and rhythm are part of the
   ease budget, not decoration on top. A chapter that hits every
   number but reads bare has optimized the proxy: the formulas
   buy parse-cheapness so the *experience* can be rich.

## 9. Honest limits

- The API table is journalism-corpus, not fiction — direction and
  rough thresholds hold; exact percentages are trade canon
  (T0-trade, flagged).
- Thresholds are conventions, not laws — every number is TUNE per
  register; a braided register legitimately sits higher. The
  failure this file prevents is *unexamined* load, not load
  itself.
- Screen/mobile reading behavior specific to serialized webfiction
  (scroll pace, skim patterns, session length) is unmeasured
  academically — platform conventions are T1.
- Formula compliance ≠ readable: coherence lives at the chain
  level (line-coherence.md) and the content level
  (reader-cognition.md); this file owns the within-sentence budget
  only.
