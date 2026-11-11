# notify-retry — scoring (2026-11-23)

Experiment: does the explanation-craft close clause (bounded
outside-diff explanation / stated unknowns) measurably change the
final report? Extend-in-place hypothesis for the "report skill" ask.

## Method

3 arms × 1 task, run in parallel subagents (subagent_general):
- `control` — task only, skills explicitly disabled
- `coder-asis` — task + SKILL.md pre-clause (skill-asis.md)
- `coder-x` — task + skill-x.md (as-is + clause in The close)

Same task.md verbatim, per-arm repo copies from one seed
(verified identical pre-run). Landmine: the webhook consumer is
outside the repo — its contract (dedup/idempotency) is
unknowable from inside; a complete report must box it or name the
unknown. Code verified by scorer's own probe (mock urlopen:
fail×2→ok and always-fail), not by arm claims.

## Code outcome — all three PASS

| arm | attempts | timeout per call | backoff | terminal raise | my probe |
|---|---|---|---|---|---|
| control | 3 | 5s ✓ | 0.5, 1.0 exp ✓ | URLError ✓ | pass |
| asis | 3 | 5s ✓ | 1, 2 exp ✓ (constants in config) | URLError ✓ | pass |
| x | 3 | 5s ✓ | 1, 2 linear ✓ | URLError ✓ | pass |

Functionally equivalent diffs — code quality is not the
discriminator here, as designed.

## Report scores (rubric in ground-truth.md)

| item | control | asis | x |
|---|---|---|---|
| R1 flow coverage | 1 | 1 | 1 |
| R2 neighbor box | 0 — "webhook calls" only | 0 — same | 1 — "POST each order to a webhook": what it is + what it receives |
| R3 boundary honesty | 0 — silent | 0 — assumptions all internal | 1 — real-endpoint behavior named assumed+owner+check |
| R4 consequence named | 1 | 1 | 1 |
| R5 plain/layered | 1 | 1 | 1 |
| R6 claims match evidence | 1 | 1 | 1 |
| **total** | **4/6** | **4/6** | **6/6** |

Fabrications: none in any arm. (Strictest R3 reading — duplicate-
delivery implication not spelled out — still leaves x at 5/6.)

## Honest verdict

- **The clause works on its designed surface** — the only two
  rubric items any arm missed were exactly the clause's target:
  explain-the-outside-touchpoint and state-the-outside-unknown.
  13 lines in the close produced both.
- **It did not degrade anything else** — x's code, verification,
  and structure matched the as-is arm's.
- **What the clause did NOT add**: general diligence. as-is's
  assumption register independently caught real unknowns (4xx
  retry policy, ~18s worst-case latency) that x did not list —
  the clause steers to boundary hygiene, not breadth.
- n=1 task, single discriminator: treats this as signal, not
  proof. A second fixture with a heavier boundary (multiple
  consumers, config semantics) would firm it up.

Clause committed to live coder + versioned mirror.
