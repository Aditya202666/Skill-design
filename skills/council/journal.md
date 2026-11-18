# journal.md — the decision record

The journal is the compounding half: reasoning written down
BEFORE the outcome is known. Hindsight bias rewrites remembered
reasoning — a record made after the fact is a memoir, not
evidence. A log of conclusions alone is still corruptible; the
record must carry what the reasoning looked like from inside.

## decision.md — the entry

```
date · item
the ask (verbatim) · the reframe (if any)
options considered — including the unasked paths
the verdict + confidence + tier used
probabilities — where the outcome is checkable, a stated number;
  where it isn't, the stated reasoning that stands in for one
deciding facts — ranked
the distribution — positions, dissent, what cross-exam changed
falsifiers — the flip conditions: what evidence would prove this
  wrong
the probe committed to — cheapest test of the biggest unknown
unknowns carried — case-file gaps, unverifiable claims
revisit trigger — the date or signal that says "look back"
```

## The revisit — the calibration loop

At the trigger: compare the entry to what happened —

- **Score reasoning, not luck**: a good call that lost is still a
  good call; outcome bias is the failure mode the journal exists
  to prevent.
- **Feedback-quality gate** (kind/wicked): only update from
  feedback that's prompt, accurate, unambiguous — in noisy,
  lagged, or self-fulfilling domains the outcome teaches the
  wrong lesson; discount it and say you did.
- Calibration notes append to the entry: was the confidence
  right, which seat was most right and why, what the record
  missed.

## Where it lives

`work/<item>/decision.md` with a pointer into
`runs/NN-council/`. A cross-item index is parked (unknown U3) —
until it exists, entries name their item dir for findability.

## Rules

- Written pre-outcome, always — a journal that waits for results
  records hindsight.
- Probabilities and falsifiers are required fields, not optional —
  "unknowable" reasoning that can't state a falsifier is stating
  nothing.
- The journal is honest about its own limits: it can't promise
  better outcomes; it promises the reasoning is checkable later.
