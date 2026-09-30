# Coder skill — competitive R&D (the cream, and what we took)

Sources: addyosmani/agent-skills (117k★ — top engineering-workflow pack),
obra/superpowers (260k+ installs/skill — most-installed individual
skills: test-driven-development, systematic-debugging, writing-plans),
anthropics/skills (official, 194k★), karpathy-guidelines (195k
installs — 4-rule behavioral pack), wshobson/agents (42k★, 185 skills),
Google eng-practices + SWE-at-Google, verify-before-done skill family,
Proof/Tautline/DoneLatch done-gates, ReVeal/COVERA/TDD-Agent research.

## What the winners share (the transferable skeleton)

1. **An Iron Law in caps** — one absolute sentence a reviewer could
   quote: "NO PRODUCTION CODE WITHOUT A FAILING TEST FIRST". Skills
   without one get negotiated away step by step.
2. **Anti-rationalization tables** — the single most-repeated pattern.
   Every serious pack pre-empts the excuses the agent itself will make
   ("too simple to test", "I'll test after", "keep as reference")
   with a two-column excuse→reality table. This is the enforcement
   layer prompt-only rules lack.
3. **Red-flags — STOP** — a list of thoughts that mean "restart the
   process": "quick fix for now", "just try changing X".
4. **Phased workflow with evidence checkpoints** — addyosmani's core
   design claim: a skill is NOT reference documentation, it's a
   workflow with checkpoints that produce evidence, ending in an exit
   criterion. Steps without evidence get skipped.
5. **Watch-it-fail as a verification primitive** — the red phase: a
   test/check never seen failing proves nothing. "You never watched it
   fail, so you never proved it can catch the bug."
6. **Fix-attempt counting** — systematic-debugging's best rule: 3+
   failed fixes on the same failure = the architecture is wrong;
   escalate, don't stack fix #4. This is the fix-on-fix trap from the
   real MRs in formalized form.
7. **Mutation probe** (addyosmani review step 2): invert one condition,
   watch the suite stay green = the test can't catch the change.
   Stronger version of "name a firing case" — make the bad input
   actually fail.
8. **Karpathy's frame** — restate vague asks as verifiable success
   criteria before coding; state assumptions explicitly; surgical
   changes (every changed line traces to the request).
9. **Condition-based waiting** — the correct fix for an arbitrary sleep
   is polling a condition, not deleting the wait (t2's busy-wait).
10. **Separate refactor from feature** (Google eng-practices) — a
    change that does both is two changes.

## What we deliberately did NOT take

- TDD-as-mandatory (obra's Iron Law applied to tests) — these repos
  have zero tests; the skill keeps "watch it fire" as the primitive,
  test-file optional.
- The done-gate hook machinery (Proof/Tautline) — harness-level,
  doesn't exist in this environment; the claim=command+output rule is
  the portable half.
- The full brainstorm→plan→TDD→subagent pipeline (superpowers) —
  heavyweight methodology, not a write-time check layer.
- 5-axis review (addyosmani) — that's the `review` skill's domain.

## iter10 changes applied

- Iron Law added: "NO BEHAVIOR CLAIM WITHOUT A MECHANISM THAT CAN
  FALSIFY IT" — fits our evidence-grades model.
- The Frame phase (karpathy): restate ask → verifiable criteria; state
  assumptions; name the smallest complete change.
- Anti-rationalization table (9 rows, mapped to our 8 checks).
- Red-flags — STOP list.
- 3-fix escalation rule in the Done Gate (fix-on-fix trap formalized).
- Check 8 extended: arbitrary sleep → condition-based waiting is the
  correct fix, not deletion.
- Done Gate restructured as an evidence gate: command+output, every
  guard seen firing, tiers honest, per-line traceability.
- Phased structure: Frame → Checks → Done Gate (was: flat list).
