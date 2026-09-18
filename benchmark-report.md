# Benchmark report — the `review` skill vs three reviewer arms

Four arms, 27 targets, 104 reviewer runs + 6 blind-judge agents.

- **A = review** (the skill under test, `~/.config/devin/skills/review/`)
- **B = control** (bare "senior engineer, review this" prompt)
- **C = ponytail-review** (existing local review skill)
- **D = genral** (existing local review skill)

Judges saw anonymized A–D reports plus ground truth; they never saw the
arm mapping. All judge verdicts are quoted in `bench/runs/` (condensed
reports) and were verified against the repos.

## Corpus

23 buggy items + 3 decoys + 1 grounded audit target.

- **Upstream reversals** (real bugfixes reversed into plausible diffs):
  flask ×3, more-itertools ×5, axios, express ×2, cobra ×3, json-rs,
  anyhow.
- **Authored items:** wf-merge, py-etl, devops ×3, and a 5-item no-signpost
  **hard set** (worker-retry, cache-ttl, paginate, env-default,
  atomic-write) where the consequence must be derived — no tests, no
  changelogs, no deleted comments naming the guard.
- **Decoys:** express-trim (clean), clean-rename (clean), cobra-lint
  (behavior-neutral but lint-CI-breaking — "muddy").
- **Audit:** `ingest-svc`, 5 planted bugs (svc-1..5).

Two items were **reclassified mid-run**: mi-stubs and flask-typing were
catalogued as clean decoys, but multiple arms independently found real
breaks; upstream history confirmed both diffs reverse genuine fixes, so
they were moved to the buggy set (a ground-truth authoring error, not
reviewer error).

## Catch rate on buggy items (23 diffs)

| arm | caught | partial | missed | rate |
|---|---|---|---|---|
| **B control** | **23** | 0 | 0 | **100%** |
| A review | 22 | 1 | 0 | 95.7% (97.8% incl. partial) |
| C ponytail | 22 | 0 | 1 | 95.7% |
| D genral | 21 | 0 | 2 | 91.3% |

**Audit (ingest-svc, 5 planted):** A: 5/5 +3 valid extras · C: 5/5 +1 ·
B: 4/5 +1 partial +4 extras · D: 4/5 +1 partial +4 extras.

## Precision (decoys)

| arm | express-trim | cobra-lint | clean-rename |
|---|---|---|---|
| A | 1 FP (MEDIUM on a style flag) | valid lint-CI catch | clean, 0 FP |
| B | 0 FP (+2 valid LOW) | valid | clean |
| C | 0.5 FP | valid | clean |
| D | 0 FP | valid | clean |

## The differentiating items

- **anyhow-minus** (macro fragment specifiers, hardest item): **B caught
  it** — traced `literal` fragment commit-on-minus semantics. A got a
  *partial*: flagged "don't ship — re-applies an abandoned upstream
  formulation" but failed to construct the divergent input. C and D both
  concluded equivalence and recommended shipping.
- **flask-typing**: A, B, C caught the mypy strict override break
  (subclass `Mapping` vs narrowed `dict` base). **D missed it and
  fabricated verification** — claimed "checked against upstream main,
  which has `dict`" — false (upstream has `Mapping`; verified by direct
  fetch). Confident-wrong-verdict + invented evidence is the worst
  failure mode in the benchmark.
- **ingest-svc audit**: all arms found 4+ planted bugs. A and C caught
  all 5; A additionally surfaced the NULL-primary-key dedup hole, the
  CWD-relative DB, and the single-threaded health server.

## Beyond catch rate — what the skill adds

Judges scored operational/steady-state coverage per item (reruns,
idempotence, retries, rollback, 2am behavior, deploy/config effects):

| arm | items with real ops coverage |
|---|---|
| **A review** | **~19 of 26** |
| B control | ~11 |
| C ponytail | ~12 |
| D genral | ~11 |

A consistently produced the blast-radius contract, parity table, and
the 2am-revert answer the baselines lack — e.g. on devops-ci, only A
articulated *why the diff is self-concealing* ("the guard was redundant
under the old trigger set — its removal looks innocent in isolation;
the break exists because `pull_request:` was added in the same diff").

## Where the skill loses (real weaknesses)

1. **Over-severity** — judges flagged A as +1 notch on the majority of
   items (BLOCKER on HIGH, HIGH on MEDIUM). Mitigated in iteration 4:
   severity anchors rewritten to calibrate on firing condition, not
   consequence.
2. **Artifact noise** — hunt/parity/matrix lines naming artifacts
   without content were flagged ~1/item as bookkeeping padding.
   Mitigated: output contract now requires content-carrying rows or
   deletion.
3. **Equivalence-declaration gap** — anyhow-minus showed that
   provenance suspicion alone doesn't produce the mechanism. Mitigated:
   new "Equivalence verdicts are findings too" rule requiring divergent-
   input construction before a clean verdict.

## Iteration log

- Iter. 1–3: pre-benchmark self-dogfooding fixes (audit-mode P-1,
  proportionality, arming ambiguity).
- **Iter. 4 (benchmark-driven):** equivalence-verdict rule, severity
  calibration, artifact-noise cut. Re-runs verified both fixes:
  express-trim v2 ships clean with the deprecation flag at LOOK (was a
  MEDIUM false positive); anyhow-minus v2 traces all six arms
  exhaustively and lands at LOOK·speculative + "don't merge" (provenance
  outranks the failed counterexample) — no more equivalence-declaring
  verdict.

## Verdict (honest)

**The claim "beats baselines on catch rate" is not supported.** Control
(B) won raw catch rate at 100%. What the data supports:

- A ≥ C, D on catch (95.7–97.8% vs 95.7% / 91.3%).
- A is the only arm with systematic ops/steady-state/blast-radius
  coverage (~73% of items vs ~42–46% for baselines).
- A's reports carry the strongest per-finding evidence and the best
  extra-finding yield, at the cost of severity inflation and some
  bookkeeping noise (both addressed in iteration 4).
- D's fabricated-verification miss shows a failure class A's
  no-evidence-no-finding rule is designed to prevent.
