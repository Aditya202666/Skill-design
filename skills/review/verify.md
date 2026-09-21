# verify.md — the verification pass (Pass 4)

Generation and judgment are different acts. Every candidate finding gets
re-derived before it may be reported — a finding is an allegation until its
mechanism is reconstructed from the code.

## Per-finding re-derivation

For each candidate:

1. **Open the cited lines fresh** — not the hunt's memory of them. The
   quoted code must exist verbatim; line numbers must resolve.
2. **Construct the failing case end-to-end.** The concrete input → the
   path it takes → the wrong result. If you can't walk the failure through
   actual lines, you don't have a finding.
3. **Kill the easy defenses first.** Check whether existing validation,
   callers, tests, or the type system already prevent the case. A bug that
   requires impossible input is not a bug.
4. **Check the mechanism, not the vibe.** "This looks wrong" fails;
   "on input X, line Y assigns Z, which caller W passes to the DB" stands.
5. **Rate the evidence:**
   - `evidence` — traced end-to-end; the break is demonstrated from code.
   - `strong` — mechanism clear, one assumption needed (named).
   - `speculative` — plausible but unproven → demote to LOOK or drop.
     Speculative never ships as a defect-class finding.

## FP-prune questions (apply to each survivor)

- Would the concrete case actually occur at the declared load/scope?
- Is the "bug" a deliberate decision (`shortcut:`-style marker, doc, test
  pinning the behavior)?
- Does the failure depend on an impossible state or a caller that doesn't
  exist?
- Is the severity honest — or inflation to justify the hunt?

## Dedupe and conflict

Same fault reported by two hunts = one finding, two hunt tags (the
convergence is supporting evidence, not two rows). If a hunt's finding
contradicts another's clean sweep on the same lines — the flag stands by
default; re-derive it yourself.

## Equivalence verdicts are findings too

"These two paths are equivalent" is a claim with the same burden as
"these two paths diverge" — a behavior-preserving verdict needs the same
re-derivation. When any hunt or provenance signal marks a changed path as
suspicious-but-equivalent-looking:

1. **Attempt the divergent input before declaring equivalence.** Trace the
   actual evaluation/parse/match order — which branch is tried first, which
   matcher commits on what token, which guard is consulted in which order.
   If you cannot name the order, you have not checked equivalence.
2. **Provenance + no mechanism = LOOK, never "looks equivalent, ship."** If
   upstream shipped and reverted this exact formulation, or a deleted
   comment/test names its purpose, the suspicion outranks your inability
   to construct the counterexample — report it at LOOK with the failed
   construction noted, not as a clean verdict.
3. **Semantic equivalence ≠ consequence equivalence.** Identical output
   can still drift on timing, memory, lint/type surfaces, or repeat-run
   state — check the non-output rows before calling it clean.

## Hostile self-sample

Before trusting your own clean areas: pick one region you found nothing in
(the most "obviously fine" file or the most boring hunk) and re-derive
≥20% of it fresh. A clean sweep you can't re-derive is a sweep you didn't
do.

## What verify is not

Not a second opinion of severity. Not a re-read of the hunt notes. It's the
mechanism rebuilt from the code — the difference between "the reviewer
thinks" and "the reviewer demonstrated".
