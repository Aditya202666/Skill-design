# debug skill — competitive R&D

Three proven traditions + agent-specific research. Every major
debugging methodology converges on the same skeleton — the differences
are what they emphasize.

## Tradition 1: Agans — Debugging: The 9 Indispensable Rules

THE debugging book. The rules and what they teach:

1. **Understand the system** — read the manual/code/env in depth;
   the bug is usually in a layer you only think you know.
2. **Make it fail** — repro for three reasons: to look at it, to get
   a clue, and *to tell when it's fixed*. Intermittent → "find the
   uncontrolled condition" — the flakiness is itself the first bug
   (timing/state/randomness). Don't *simulate* the failure —
   stimulate it.
3. **Quit thinking and look** — get data first; never repair from a
   guess. See the failure, see the details, then think.
4. **Divide and conquer** — bisect: narrow the failure to a layer,
   a line, an input bit.
5. **Change one thing at a time** — two changes = can't attribute.
6. **Keep an audit trail** — what you tried, what it disproved;
   the log is the hypothesis ledger.
7. **Check the plug** — verify the fundamentals first: is it on,
   is it the right env, are the assumptions that seem trivial true.
8. **Get a fresh view** — the accumulated context becomes the bias;
   hand the audit trail to fresh eyes.
9. **If you didn't fix it, it ain't fixed** — the symptom going away
   is not the fix; re-run the trigger.

## Tradition 2: Zeller — Why Programs Fail (scientific method)

Formal debugging as science:

```
observe failure → invent hypothesis consistent with observations
→ use hypothesis to make PREDICTIONS → test predictions
→ confirmed: refine; contradicted: alternate hypothesis → repeat
```

Key contribution vs folk debugging: the hypothesis must make
*falsifiable predictions* before any test — the prediction is the
checkable claim. Delta debugging extends this to automated input/
diff minimization (narrow the failing input to its minimal trigger).

## Tradition 3: Agent-loop debugging (the new canon)

Debug2Fix (interactive debuggers in agents: +20% resolve, lets
weaker models match stronger ones — tool design > model size),
claude-code-kit debugging.md, AI/TLDR agent loop, FrootAI
collective-debugger, OpenExpertise systematic-debugging flow.

The convergent loop: **reproduce → isolate → hypothesize out loud →
failing test → fix & verify** — the order matters because each step
feeds the next with evidence and skipping reverts to guessing.

Agent-specific findings worth stealing:
- **Capture the trigger as a runnable artifact** (command / payload /
  failing test) — the thing you re-run UNCHANGED in verify. If you
  can't re-run it identically after the fix, you can't prove the fix —
  only assert it. This is the strongest single idea in the corpus.
- **Hypothesize before editing** — "the bug is X because Y; if I'm
  right, Z should be true". A hypothesis is checkable; a fix is not.
  Confident-but-wrong theories die at the cheapest moment.
- **"It just broke" = something changed** — deploy/config/dep timeline
  in the last 24h is evidence, not background.
- **Read error signals literally is a trap** — "timeout" can be OOM;
  correlate across signals before believing the headline.
- **Shotgun logging kills signal** — instrument *boundaries*, not
  every line.
- **Debug in production is a last resort** — reproduce on a safe copy
  first.
- **Fixes symptoms not causes** — 5-whys: timeout → pool exhausted →
  no connection limit. The source fix, not the symptom fix.
- **Persistent hypothesis state** (OpenExpertise): the investigation
  log lives outside the chat so a walk-away doesn't lose it.

## The failure modes these exist to kill (mapped to our data)

| Agent failure (taxonomy) | Debug counter |
|---|---|
| False premise 30.7% | Hypothesis graded + falsified before edit |
| Premature action 3.7% | Repro before any fix attempt |
| Output misreading 4.4% | Correlate signals; don't trust the headline |
| Ignored signal 4.1% | Audit trail records contradictions |
| Fix-on-fix stacking | 3-fix escalation (absorbed from coder) |
| Silent semantic failure | Trigger artifact re-run = the honest verify |

## Design requirements (distilled)

MUST:
1. Iron law: NO FIX WITHOUT A REPRODUCED ROOT CAUSE
2. Trigger artifact — runnable, re-runnable, unchanged at verify
3. Hypothesis = cause + prediction, graded like a claim, before edit
4. Divide-and-conquer localization (boundaries, bisect, blame)
5. One variable at a time; audit trail of tried+disproved
6. 3 failed hypotheses → fresh view (fresh subagent/context or human)
7. Fix at root cause (5-whys), minimal change → coder handoff
8. Verify = same trigger, red→green, plus blast-radius check
9. Intermittent = investigate the uncontrolled condition first
10. Deploy/change timeline when "it just broke"

SHOULD: instrument boundaries not lines; correlate signals; staging
repro before prod touch; the audit trail lives as a file for
walk-away resume.

WON'T (deliberately): interactive-debugger tooling (Debug2Fix is a
harness feature, not a skill); TDD doctrine (the failing test is a
trigger-artifact *form*, not mandatory); production debugging rules
beyond the "safe copy first" line.
