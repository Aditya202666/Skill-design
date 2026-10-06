# debug — skill design

## Identity

`debug` owns the phase between "something's broken" and "write the
fix": symptom → reproduced cause → hypothesis → minimal fix. It
hands the fix-writing to `coder` and the fix-diff to `review`.

## The phases (each produces an artifact)

```
P0 SYMPTOM     → what's observed vs expected (one line each)
P1 REPRODUCE   → the trigger artifact: a runnable command/input/test
P2 LOCALIZE    → divide & conquer to one line/layer/boundary
P3 HYPOTHESIZE → cause + falsifiable prediction, graded
P4 FIX         → coder's checks apply; root cause not symptom
P5 VERIFY      → same trigger unchanged: red → green + blast radius
```

## The Iron Law

```
NO FIX WITHOUT A REPRODUCED ROOT CAUSE
```

A fix you can't watch fix the trigger is a guess — even when it
"works". The trigger artifact is the contract: if you can't re-run
it identically after the fix, you can't prove the fix.

## Requirements checklist (from R&D)

- [ ] Reproduce before any fix attempt — can't repro = gather data,
      don't guess
- [ ] The trigger is a runnable artifact, not a description
- [ ] Intermittent → investigate the uncontrolled condition first
      (timing/state/randomness IS the bug)
- [ ] "It just broke" → check the deploy/config/dep timeline (24h)
- [ ] Localize by bisection — boundaries, never shotgun logging
- [ ] Hypothesis = cause + prediction ("if right, then Z") — stated
      before any edit, graded executed/traced/reasoned/assumed
- [ ] One variable at a time; audit trail of tried + disproved
- [ ] 3 failed hypotheses → fresh view (fresh context/subagent or
      human) — accumulated context is the bias
- [ ] Fix at the source (5-whys): timeout → pool exhausted → no
      limit — fix the limit, not the timeout
- [ ] Verify = same trigger unchanged → red→green; "if you didn't
      fix it, it ain't fixed"; then blast-radius check (review
      handoff)
- [ ] Error headlines lie — correlate signals before believing
      ("timeout" can be OOM)

## Anti-rationalization rows (the excuses)

- "The stack trace tells me the cause" → traces name where it died,
  not why it was called wrongly
- "Can't reproduce in this env" → gather data / safe copy — a guess
  is not a diagnosis
- "One more quick try" (after 2) → structure's wrong, escalate
- "Logging everywhere will find it" → shotgun kills signal; boundaries
- "It worked before" → something changed; the timeline is evidence
- "Probably X, let me fix that" → state the hypothesis + prediction
  first

## Boundary

- Ends when a diff exists → `coder` writes it
- Fix-diff → `review` hunts it (the fix itself gets reviewed like any
  change)
- Absorbs coder's 3-fix-escalation rule — it lives upstream here
- Trigger artifact stays a file (walk-away resume + postmortem)

## Open questions for the bench

- Can a fixture plant a bug whose root cause is non-obvious but
  verifiable? (the discriminating property: arms that guess-fix get
  caught)
- Multi-cause bugs (two independent bugs compose the symptom) —
  the bisect-vs-luck discriminator.
