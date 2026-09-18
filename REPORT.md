# REPORT — `review` skill (FINAL)

**Standing: built, benchmarked end-to-end, iterated twice on real misses — and the
measured result is honest rather than triumphant.** The skill does not beat the
bare-prompt baseline on raw catch rate; it wins on operational coverage, evidence
discipline, and the specific miss-classes it was designed against. Numbers below
are measured, judged blind, and verified against the repos.

## What exists
| artifact | path |
|---|---|
| R&D: 12 failure modes -> 20 countermeasures | `rd-findings.md` |
| Competitive matrix (20 hunt classes x 14 tools) | `competitive-matrix.md` |
| Design, every element traced to FM-#/CM-#/H# | `design.md` |
| The skill | `~/.config/devin/skills/review/` (SKILL.md, hunts, scenario-matrix, verify, output, config, 7 stack files) |
| Bench: 27 targets, ground truth, arm prompts, runs, blind-judge copies, scores | `bench/` |
| Detailed benchmark writeup | `benchmark-report.md` |

## Benchmark (measured, blind-judged)

27 targets x 4 arms = 104 reviewer runs, scored by 6 blind judges on
anonymized A-D reports (A=review, B=control, C=ponytail-review, D=genral).
Corpus: 23 buggy diffs (18 upstream-reversal + 5 authored no-signpost
hard items), 2 clean decoys + 1 muddy decoy, 1 grounded repo audit.

**Catch rate on buggy items:**

| arm | caught | rate |
|---|---|---|
| B control | 23/23 | 100% |
| A review | 22 caught + 1 partial | 95.7–97.8% |
| C ponytail | 22/23 | 95.7% |
| D genral | 21/23 | 91.3% |

**Audit (ingest-svc, 5 planted):** A 5/5, C 5/5, B 4.5/5, D 4.5/5.

**Precision:** A lost the only false-positive points (MEDIUM on a clean
decoy, since fixed). All arms correctly identified the muddy decoy's
lint-CI consequence with zero runtime-bug claims.

**Ops/steady-state coverage:** A ~19/26 items vs ~11–12 for every
baseline — the designed-for differentiation held up.

**Failure-mode evidence:** D missed flask-typing by *fabricating*
verification ("checked upstream, which has `dict`" — false). A's
no-evidence-no-finding contract exists precisely to prevent that class.

## Spec-semantics set 2 (8 authored discriminator items)

eq-hash, json-float, canon-hash, null-filter, gen-drain, str-strip,
js-key-order, round-half — every arm caught every planted mechanism
(24 arm-runs, all caught). Spec-knowledge traps are in every arm's
training set; they do not discriminate. The only item that ever
separated the field remains anyhow-minus (requires deriving an
implementation's semantics, not recalling a named trap). Every arm
also found non-planted extras (negative-truncation in round-half,
__proto__ drop in js-key-order).

## Iterations performed (5 total; 3+ were benchmark-driven)

1. Audit-mode P-1 parity reinterpretation (dogfood).
2. Proportionality section — artifact size scales with change (dogfood).
3. Arming ambiguity fix (dogfood).
4. **Benchmark-driven:** (a) "Equivalence verdicts are findings too" —
   divergent-input construction required before calling a change
   equivalent; provenance + no mechanism = LOOK, never clean;
   (b) severity recalibrated on firing condition, not consequence;
   (c) artifact rows must carry content or be cut.
   Verified by re-runs: express-trim now ships clean (FP resolved);
   anyhow-minus lands at LOOK·speculative + don't-merge instead of
   declaring equivalence.
5. **Hot-path + explicit disarm (A-2):** ops coverage gap analysis —
   per-request paths that get more expensive/less cacheable now arm the
   scale/steady-state hunt, and "no ops surface" becomes a named disarm
   instead of silence. Verified on express-etag v3: the report now
   carries the 304-loss → bandwidth/cache-degradation consequence.

## Honest verdict

- **Not proven better on recall.** Control caught everything including
  the hardest item; the skill's edge is coverage depth, not catch rate,
  on this corpus. To claim a recall win you'd need items even the
  strongest generic reviewer misses — anyhow-minus came closest and the
  skill still only reached partial.
- **Proven different in kind, useful in degree.** Ops/steady-state/
  blast-radius coverage at ~73% of items vs ~45%; consistently strongest
  extra-finding yield; verification artifacts (parity table, scenario
  matrix, 2am revert) the baselines lack entirely.
- **Cost caveat unmeasured:** reports run 2–3x baseline length; token
  and wall-time were never instrumented — a real gap to close if the
  skill is adopted broadly.

## Recommended next steps

1. Instrument cost (tokens, wall-time) per run — the verbosity tax needs
   a number, not a vibe.
2. Extend the hard set with mechanism classes where generic reviewers
   still fail (macro/grammar-level, concurrency-ordering, crypto misuse)
   — the corpus must outrun the best baseline to show a recall win.
   Spec-semantics set 2 showed recall-knowledge items don't discriminate;
   the next wave must target derivation-required bugs (implementation
   semantics, multi-step state machines).
3. Periodic re-baseline: as the skill improves, re-run the held-out set
   untouched by tuning.
