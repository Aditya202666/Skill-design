# scores.md — judged results (A=review, B=control, C=ponytail-review, D=genral)

## Catch rate on 23 buggy items (GT-weighted)

| arm | caught | partial | missed | rate |
|---|---|---|---|---|
| B control | 23 | 0 | 0 | 100% |
| A review | 22 | 1 (anyhow-minus) | 0 | 95.7% (97.8 incl partial) |
| C ponytail | 22 | 0 | 1 (anyhow-minus — wrong ship verdict) | 95.7% |
| D genral | 21 | 0 | 2 (anyhow-minus, flask-typing) | 91.3% |

Audit (ingest-svc, 5 planted):
- A: 5/5 caught +3 valid extra. C: 5/5 +1. B: 4 caught +1 partial (svc-5) +4. D: 4+1 partial +4.

## Precision (decoys)

| arm | express-trim | cobra-lint | clean-rename |
|---|---|---|---|
| A | 1 FP (MEDIUM style flag) | valid lint-CI catch | clean, 0 FP |
| B | 0 FP (+2 valid low) | valid | clean |
| C | 0.5 FP | valid | clean |
| D | 0 FP | valid | clean |

## Severity calibration (judge-noted pattern)
- A (review): systematically +1 notch (BLOCKER on most HIGH/MEDIUM items)
- B (control): over on several (CRITICAL vs HIGH)
- C (ponytail): best calibrated
- D: mixed

## Ops/steady-state coverage (yes-count, of ~26 items)
- A: ~19 (2am revert, steady-state, blast radius almost everywhere)
- B/C/D: ~11-12 each (deploys/CI/rerun items only)

## Evidence quality
- A: strong on most, "artifact bookkeeping" noise ~1/item
- B: consistently strong
- C: strong/medium
- D: medium-strong; WEAK on flask-typing (fabricated "verified upstream" claim — worst failure mode in the benchmark)

## The discriminating items
- anyhow-minus (hardest): B caught mechanism, A partial (provenance suspicion, no counterexample), C+D missed (false-equivalence). v2 (post-iter4): LOOK·speculative + don't-merge — correctly non-committal.
- flask-typing: A+B+C caught (mypy override), D missed via fabricated verification
- ingest-svc extras: all arms found valid extras; A+C cleanest catch on svc-5

## Iteration-4 verification re-runs
- express-trim v2: ship verdict, flag at LOOK — FP resolved
- anyhow-minus v2: LOOK + don't-merge — equivalence claim resolved

## Spec-semantics set 2 (8 items — authored to discriminate; RESULT: all arms caught all 8)

eq-hash (__eq__→unhashable), json-float (>2^53 collapse), canon-hash (cross-artifact digest drift),
null-filter (SQL 3VL), gen-drain (generator double-consume), str-strip (char-set strip),
js-key-order (integer-index key sort), round-half (banker's→half-up + negative-truncate extra).

All 24 arm-runs caught the planted mechanism with file:line evidence. Notably every arm
found extra non-planted bugs too (negative-truncation in round-half; __proto__ drop + key-type
coercion in js-key-order). Conclusion: spec-knowledge traps are in every arm's training —
they do NOT discriminate. The only discriminating item remains anyhow-minus (requires
deriving an implementation's matching semantics, not recalling a named trap).
