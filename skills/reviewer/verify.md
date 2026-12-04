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

## Clearance grades (the asymmetric-evidence fix)

"No case, no finding" has a twin: **no run, no clearance.** Every
"looks fine / handled / equivalent / disarmed" statement is itself a
claim, and gets an evidence grade the same way findings do:

| Grade | Meaning | May appear in verdict/MR text as fact? |
|---|---|---|
| `executed` | a probe or test ran and its output was seen | yes |
| `traced` | read through the real code path end to end, callees included | yes, path cited |
| `reasoned` | derived from knowledge of the API/semantics | no |
| `assumed` | stated without checking | no — listed under `Not checked / assumed` |

**Artifact-first clause:** a claim about an external artifact's *shape* —
driver result fields, API response shapes, config keys, enum values,
queue payloads — cannot be graded `reasoned` when the artifact itself is
reachable (vendored source, `@types`, installed package, a live URL
in-repo, a runnable probe; skip the probe if already run this session).
An open doubt that costs one probe is an
unfinished check, not an assumption to note: run it, or flag it as a
finding. `assumed` rows must carry an owner and a named check — an
un-owned assumption is a finding. And `assumed` is the last resort,
not the first: a material fact the requester can settle — prod values,
deployed config, intended behavior, external callers — gets asked in
chat during the run. Asking is a check; an unasked `assumed` on a
requester-knowable fact is a finding.

Any clearance below `traced` is listed, not claimed. A review whose
clearances are mostly `reasoned`/`assumed` has a systematically
understated residual risk — that is itself reportable.

The same bar covers the survey sweep: "neighbor unaffected", "consumer
unaffected", "no ripple" are clearances — each needs a swept zone and an
evidence grade, not an absence of findings. A zone marked
`skipped: <reason>` supports no clean claim; the verdict's blast-radius
line covers swept zones only.

## The claim ledger

Every behavioral claim made in the report (verdict lines, "same"
verdicts, hunt disarms, "handles X") lands in a ledger:

`| claim | where asserted | grade | check or owner |`

Claims below `traced` are rewritten as assumptions (named owner + named
check) or removed — this applies equally to text destined for the MR
description, where unqualified claims become team knowledge.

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
2. **Provenance + no mechanism = LOOK, never "looks equivalent, ship".** If
   upstream shipped and reverted this exact formulation, or a deleted
   comment/test names its purpose, the suspicion outranks your inability
   to construct the counterexample — report it at LOOK with the failed
   construction noted, not as a clean verdict.
3. **Semantic equivalence ≠ consequence equivalence.** Identical output
   can still drift on timing, memory, lint/type surfaces, or repeat-run
   state — check the non-output rows before calling it clean.

## Probes (scratch-space execution)

Read-only bans edits to the repo, not execution. For every API whose
async/error semantics a claim depends on — `await` on a non-thenable,
`_final` vs `_flush` ordering, driver return shapes, real values of a
runtime comparison — run a one-line probe in scratch space or cite docs
(a probe already run this session counts — don't re-run it). A probe that can't run downgrades the clearance to `reasoned` and is
listed; that is cheaper than a wrong "fine". Never claim `executed`
without the output.

## Hostile self-sample

Before trusting your own clean areas: pick one region you found nothing in
(the most "obviously fine" file or the most boring hunk) and re-derive
≥20% of it fresh. A clean sweep you can't re-derive is a sweep you didn't
do.

## What verify is not

Not a second opinion of severity. Not a re-read of the hunt notes. It's the
mechanism rebuilt from the code — the difference between "the reviewer
thinks" and "the reviewer demonstrated".
