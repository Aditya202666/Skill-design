---
topic: decisions/screening
sources: [
  Tversky, Psychological Review 1972 (T0 — Elimination-by-Aspects; stochastic aspect-order elimination),
  Einhorn, Psychological Bulletin 1970 (T0 — conjunctive/disjunctive noncompensatory rules),
  Payne, OBHP 1976 + Payne/Bettman/Johnson, Adaptive Decision Maker 1993 (T0 — two-phase reality: noncompensatory screen → compensatory choice; contingent effort-accuracy),
  Hauser & Wernerfelt, J. Consumer Research 1990 + Roberts & Lattin JMR 1991 (T0 — consideration-set economics: the two-stage architecture in markets),
  Gigerenzer & Goldstein, Psychological Review 1996 (T0 — Take-The-Best lexicographic inference; contested as preference rule),
  Keeney & Raiffa, Decisions with Multiple Objectives 1976 (T0 — MAUT/MAVT; preferential independence; swing weights),
  Edwards & Barron, OBHDP 1994 (SMART/SMARTER) (T0 — rank-order-centroid weights for elicitation robustness),
  Schoemaker & Waid, Mgmt Science 1982 + Borcherding/Eppel/von Winterfeldt, Mgmt Science 1991 + Bottomley/Doyle/Green JMR 2000 + Bottomley & Doyle Omega 2001 (T0 — stated weights are method-dependent, weakly convergent),
  Fischer, OBHDP 1995 (T0 — range insensitivity: blind-elicited weights mis-specified; weights must see the score ranges),
  Belton & Gear, Omega 1983 + Saaty & Vargas 1984 (T0/CONTESTED — rank reversal on set-dependent normalization),
  Dawes & Corrigan, Psychological Bulletin 1974 + Dawes, Am Psych 1979 + Wainer, Psych Bulletin 1976 + von Winterfeldt & Edwards 1975/1986 + Durbach & Stewart Omega 2009 (T0 — flat maximum: equal/random weights ≈ optimal among admissible options),
  Kuncel, Klieger, Connelly & Ones, J. Applied Psychology 2013 meta (T0 — mechanical > holistic combination, >50% validity gain),
  Simon QJE 1955 + Psych Review 1956 (T0 — satisficing; adaptive aspiration levels),
  Gilbert & Mosteller JASA 1966 + Ferguson Statistical Science 1989 (T0 — secretary problem provenance; 37% rule's five assumptions fail in real screening),
  Seale & Rapoport OBHDP 1997/JBDM 2000 + Bearden/Murphy/Rapoport 2005-06 + Caplin/Dean/Martin AER 2011 (T0 — people stop search EARLY; satisficing-form is descriptively right),
  Pirolli & Card, Psychological Review 1999 (T0 — information foraging: marginal-value stop rule),
  Huber, Payne & Puto JCR 1982 + Frederick/Lee/Baskin JMR 2014 + Yang & Lynn JMR 2014 + replies (CONTESTED — decoy effect largely confined to numeric displays; format-relevant to matrices),
  Simonson JCR 1989 + Simonson & Tversky JMR 1992 (T0 — compromise/extremeness aversion; stronger under justification pressure),
  Hsee OBHDP 1996 + Hsee/Loewenstein/Blount/Bazerman Psych Bulletin 1999 (T0 — evaluability: joint evaluation over-weights visibly-discriminating attributes),
  Scheibehenne et al. JCR 2010 + Chernev et al. JCP 2015 (T0 — choice overload conditional, mean ≈ 0),
  Bond, Carlson & Keeney, Mgmt Science 2008 + Decision Analysis 2010 + Op. Research Forum 2024 extension (T0 — ~half of objectives omitted unprompted; master-list prompting recovers; omission mis-picks the winner),
  Davis et al., IEEE RE'06 systematic review (T0 — structured interviews best elicitation; analyst experience irrelevant),
  Kano et al., Hinshitsu 1984 + Jonason et al. PSPB 2015 (provenance-flagged) (T1/T0 — must-haves are noncompensatory gates; dealbreakers asymmetric),
  Eastwick & Finkel JPSP 2008 + Joel/Eastwick/Finkel Psych Science 2017 + Hitsch/Hortaçsu/Ariely QME 2010 (T0 — stated criteria don't predict chosen fit; 0% unique-compatibility predictable),
  Schmidt & Hunter Psych Bulletin 1998 + Sackett/Zhang/Berry/Lievens JAP 2022 correction (T0 — structured screen ≈ 2× validity: ρ=.42 vs .19 corrected),
  FAR Part 15.304/15.305/15.101-1 + DoD Source Selection + GAO protest case law (T1 — mature weighted-matrix institution: criteria+weights fixed before candidates; score = input to documented tradeoff, not verdict),
  Wong/Siah/Lo, Biostatistics 2019 (T0 — multi-gate funnel canon; better early criteria beat more late effort),
  Taylor & Russell, J. Applied Psychology 1939 (T0 — screen utility = validity × selection ratio × base rate),
  Bertrand & Mullainathan, AER 2004 (T0 — surface proxies carry amplified bias),
  Goldstein & Spiegelhalter, JRSS-A 1996 (T0 — ranks need uncertainty intervals),
  Lahdelma et al. EJOR 1998 (SMAA) + Tervonen et al. JMCDA 2008 (T0 — rank-acceptability over plausible weight space; confidence factors),
  Correll & Gleicher IEEE TVCG 2014 + Newman & Scholl PBR 2012 (T0 — error bars misread; within-the-bar bias)]
last-verified: 2026-11-21
coverage: [screening architecture (two-phase reality, gates-then-score institutional canon), criteria elicitation (half-omission, master-list recovery, gates vs prefs split, stated-vs-revealed divergence), weight elicitation (method-dependence, range-insensitivity, ROC/SMARTER fix, swing weights), aggregation (flat maximum, equal-weights within noise, mechanical > holistic, admissibility precondition), search stopping (early-stopping bias, marginal-value rule, adaptive cutoffs), matrix format hazards (evaluability, decoy/compromise, set-dependent normalization → rank reversal), ranking under uncertainty (evidence-quality as column, rank-distribution/SMAA, sensitivity on decision-relevant cells), the Taylor-Russell ceiling + proxy-bias audit]
boundary: does not cover deliberation/group mechanics → decisions/deliberation.md; framing/judgment hygiene → decisions/quality.md + psychology/judgment-and-decision.md; elicitation interview technique (OARS, laddering) → decisions/deliberation.md §4; domain-limited: stated-vs-revealed evidence strongest in mate choice; screening utility math is personnel/psychometric canon — generalize to consumer/product screens directionally
---

# Screening — evaluating candidates against criteria

Load when ranking options against requirements — "which X",
"compare", "best X for Y". The canon has one spine: **the two most
decision-damaging failures live upstream of the matrix (incomplete
criteria, range-blind weights); the aggregation itself is
forgiving.** Design effort follows that fact.

## 0. The Iron Law

```
GATES BEFORE SCORES. CRITERIA BEFORE CANDIDATES.
WEIGHTS AFTER RANGES. SIMPLE AGGREGATION, HONEST UNCERTAINTY.
```

## 1. The architecture — two-phase is reality

Screen-then-choose is how humans and mature institutions actually
decide (Payne 1976; FAR source selection; clinical funnels):
- **Phase 1 — noncompensatory gate**: conjunctive cutoffs eliminate
  candidates failing any must-have. EBA-style: order the aspects by
  importance, eliminate per aspect.
- **Phase 2 — compensatory score**: weighted model ranks survivors.
- The known gate failures: conjunctive → empty set (loosen the
  aspiration — the cutoff is adjustable, Simon's ratchet);
  disjunctive → everything survives. False negatives die silently
  on their weakest dimension — flag dominant-elsewhere casualties.
- Fix criteria AND weights *before* inspecting candidates
  (procurement canon) — criteria written after seeing the pool
  are rationalized, not elicited.

## 2. Criteria elicitation — the real binding constraint

- **People omit ~half their objectives** unprompted, including ones
  rated as important as those stated (Bond/Carlson/Keeney;
  omission demonstrably mis-picks the winner). Recovery method:
  master-list/category prompting — ask against a domain checklist,
  not from scratch.
- **The rejection probe**: "what would make you reject the top
  scorer?" surfaces latent must-haves that ranked lists miss.
- **Gates ≠ preferences** (Kano + dealbreaker evidence):
  must-haves are noncompensatory — fulfillment adds nothing,
  failure kills. Elicit them separately; they live in phase 1,
  never inside the weighted score.
- **Stated ≠ revealed** (Eastwick & Finkel; Joel et al. — 0% of
  unique fit predictable; revealed-preference economics
  convergent): where past choices exist, prefer them over stated
  weights; treat stated criteria as provisional and label them.
- Structured interviews beat unstructured for elicitation itself
  (RE'06 review) — and proxy-bias audit applies (Bertrand &
  Mullainathan): a criterion correlated with an irrelevant
  attribute inherits its bias silently.

## 3. Weights — elicited blind, they're systematically wrong

- **Range insensitivity** (Fischer): importance weights elicited
  before seeing the candidate distribution are mis-specified —
  re-elicit after the score ranges are visible (swing weights or
  rank-based).
- Method-dependence: ratio/points/swing/tradeoff produce different
  vectors (Schoemaker & Waid; Borcherding). Best test-retest:
  direct rating / Max100 anchor (Bottomley & Doyle).
- Operational: provisional weights at criteria time → **swing or
  ROC (rank-order-centroid) weights re-elicited on the actual
  ranges** — one line each: "swinging this criterion from worst to
  best observed matters ~W%".
- Never min-max normalize within the candidate set — set-dependent
  scores produce rank reversal when options enter/leave. Anchor
  cells to absolute scales.

## 4. Aggregation — simple wins

- **Flat maximum** (Dawes & Corrigan; Wainer "it don't make no
  nevermind"; von Winterfeldt & Edwards): among admissible
  options, equal/random positive weights land within noise of
  optimal. Even *random* weights beat holistic judges.
- **Mechanical > holistic by >50% validity** (Kuncel meta) — the
  matrix beating the vibe isn't close.
- So: get the *signs* right and the scales right; spend effort
  there, not on fine weights. Fine weighting pays only with
  uncorrelated criteria, strong evidence, extreme true weights.
- Precondition: **remove dominated options before scoring** —
  flat-maximum protection only covers admissible choices.

## 5. Search — when to keep looking

- **Early stopping is the bias direction** (Seale & Rapoport;
  Bearden; replicated): people overvalue seen candidates,
  underweight the unseen pool. Counter: generous universe
  enumeration; nudge toward more exploration, not less.
- **Marginal-value stop** (Pirolli): continue while expected
  improvement over current-best exceeds search cost — the
  defensible generalization when recall/count don't fit the
  secretary model (whose 37% rule's assumptions all fail here;
  keep the explore-then-commit *shape* only).
- **Adaptive cutoffs**: empty survivors → loosen; rich pool →
  tighten (Simon's ratchet).

## 6. The matrix format itself biases — counters built in

- **Evaluability** (Hsee): joint evaluation over-weights
  visibly-discriminating attributes beyond their true weight —
  the matrix structurally inflates whatever varies most. Counter:
  absolute-scale cells + stated weights reported against the
  matrix's implied weights.
- **Decoy/compromise effects** are format-confined to numeric
  displays — exactly what a matrix is (contested evidence, cheap
  mitigation): flag near-dominated rows, don't silently list them.
- Per-option standalone ratings on pass/fail gates; comparative
  scores only on genuine tradeoff criteria.
- Cells that can't be verified stay empty — marked, never
  vibe-filled; an empty cell is data.

## 7. Ranking under uncertainty

- Point ranks without uncertainty are brittle (Goldstein &
  Spiegelhalter): carry **two artifacts** — the point ranking +
  rank-distribution (resample cells within their evidence grade;
  count how often each option takes rank-1 — poor-man's SMAA).
- **Confidence flag**: name the cells whose uncertainty could
  actually flip the top rank — sensitivity aimed at decision-
  relevant cells, not all noise equally.
- **Don't silently down-weight unverified cells** — evidence
  quality is a COLUMN; an implicit penalty encodes an unaudited
  risk attitude. If the decider wants robustness, that's maximin —
  an attitude to elicit, not a default.
- Error bars get misread (within-the-bar bias) — prefer explicit
  probability language ("candidate A takes #1 in ~70% of plausible
  scorings") over whiskers.
- **Score is decision-support, never the verdict** (procurement
  canon: mechanical tally without documented tradeoff rationale is
  insufficient — the report carries the tradeoff story, not just
  the number).

## 8. The ceiling — what a screen can promise

- Taylor-Russell math: expected gain = validity × selection ratio
  × base rate. With best-case structure (validity ~.4) and real
  rejection rates, screens raise expected quality *measurably* —
  they cannot certify the pick is best.
- Interaction/unique-fit is unpredictable before contact
  (Joel/Eastwick/Finkel — 0%) — promise "better than holistic
  judgment, quantifiably"; never "the right one."
- Empty-set and degenerate-pool outcomes are findings, not
  failures: a screen returning zero survivors is telling you the
  criteria or the pool is wrong — surface it, don't force a rank.

## The honest flag

Half the canonical headline numbers didn't survive correction:
structured-interview .51→.42; the "75% ATS auto-rejection" figure
is fabricated vendor lore — never cite it. Decoy effects are
format-bound and contested. Domain-limited evidence (mate choice,
hiring, procurement) generalizes directionally — the mechanism
holds, the parameters don't.
