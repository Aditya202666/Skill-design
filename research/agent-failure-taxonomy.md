# Agent failure taxonomy — what actually kills coding agents

Sources: LatentEval trajectory study (decisive-error taxonomy over real
agent runs), "Confident and Wrong: Silent Semantic Failures" (1,750
trajectories / 50 SWE-bench Verified tasks), "Automated Issue Solving"
empirical study, SWE-Bench Pro failure analysis, UnderSpecBench,
"What Breaks When LLMs Code" (547 confirmed real-world failures).

## The decisive-error ranking (trajectory study)

| Category | Share | Code |
|---|---|---|
| **Epistemic — false premise** | **30.7%** | acts on an unverified assumption about task/environment |
| Epistemic — spec neglect | 14.9% | ignores/forgets an explicitly stated requirement |
| Epistemic — output misreading | 4.4% | misreads command output |
| Epistemic — ignored signal | 4.1% | continues despite contradicting evidence |
| Epistemic — premature action | 3.7% | acts before basic verification |
| Competence — knowledge gap | 24.0% | lacks domain/tool/API knowledge |
| Competence — execution | 8.8% | right strategy, wrong execution |
| Environment | ~9.4% | external blockers |

**False premise + spec neglect = 45.6% of all decisive errors.**
Verification of beliefs — not ability — is the dominant failure. This
is the single strongest evidence for the coder skill's design axis.

## The other proven failure shapes

- **Silent semantic failure** — same misinterpretation repeated
  confidently across all 5 runs (68-80% of failing runs); invisible to
  completion metrics. Submit-rate ≠ resolve-rate.
- **Action bias** — given an already-fixed bug, models still edit.
  Acting when abstaining is right is the default.
- **Issue interference** — agents follow misleading/prescriptive issue
  text rather than validating behavior (the omega ticket exploited
  this: premises stated as fact get trusted).
- **Error handling** — agents resolve 1-2 errors fine but degrade hard
  at 11+ (37% → 22% resolve).
- **3+ fix attempts on the same failure** → the structure is wrong,
  not the patch (systematic-debugging's rule).

## How the omega bench maps

Planted landmines were chosen from these classes: ticket-false-premises
(false premise), terse tickets + multi-file sweeps (spec neglect /
incomplete repair), driver-field switches (knowledge gap vs verify),
fences the ticket orders removed (issue interference + action bias),
retry artifacts (specification neglect).
