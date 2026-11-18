# verdict.md — the ranking's contract

## The verdict scale

| Verdict | Means |
|---|---|
| `ranked-shortlist` | the screen ran clean; shortlist + matrix stand |
| `empty-set` | zero survivors — the criteria or the pool is wrong; name which, suggest the loosening |
| `degenerate-pool` | the universe was too thin to screen honestly — name the missing discovery channel |
| `criteria-conflict` | the must-haves contradict (named); no candidate could pass — fix criteria, not candidates |
| `insufficient-information` | evidence too thin to rank honestly — the probe that would fill it is named |

`insufficient-information` is a legitimate output, not a failure —
a confident rank on an empty matrix is the failure.

## The verdict block

```
VERDICT: ranked-shortlist — <top pick, one line>
Distribution: <P(#1) per shortlisted candidate — the honest
spread, not just the winner>
Deciding criteria: <the criteria that actually separated the
shortlist — what moved the ranking>
Tradeoff story: <what you buy with #1 vs #2 — the narrative the
numbers abbreviate>
Dissent: <the strongest case for a non-top candidate — preserved,
never smoothed>
Flips: <what new fact changes the top rank>
Ceiling: <the domain's honest limit>
```

## Rules the verdict enforces

- **Score is decision-support, never the verdict** — a point
  total without its tradeoff narrative is a mechanical tally;
  procurement canon holds it insufficient, and so do we.
- **Dissent is reported** — the case for the loser is as required
  as the case for the winner.
- **The ceiling is stated per domain** — low-validity domains
  (stock-picking, founding bets, future-partner fit) carry the
  line: "this screen measures criteria fit, quantifiably better
  than holistic judgment — it does not certify the pick." Unique
  fit is unpredictable before contact; the verdict says so.
- **Rank uncertainty is the output, not a footnote** — P(#1)
  numbers, not just the order.
- **The lean-alignment check** — if the shortlist matches a stated
  user lean, the verdict declares it and shows the independent
  support; a screen that lands exactly where the user hoped is
  the first place sycophancy hides.

## Handoff contract

- → **council**: the matrix + criteria.md ship as the decision's
  record — the council inherits the screened evidence, not a
  fresh start.
- → **executor**: pick-and-build chains hand the chosen option +
  the verified cells as implementation context.
