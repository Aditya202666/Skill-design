# matrix.md — the artifact contract

The matrix is scout's deliverable — it exists because a reader
must be able to *check* the screen, not trust it. Every field is
required; a contract row without content is bookkeeping noise.

## criteria.md

```
## Gates (noncompensatory — kill criteria)
| # | gate | provenance | source |
   provenance: stated / inferred / revealed-from-past-choice

## Preferences (compensatory — scored criteria)
| # | criterion | why it matters to you | provenance | provisional
    rank | re-elicited weight (on ranges) |

## Criteria audit
- master-list pass: <domains probed, what it surfaced>
- rejection probe: <what would kill the top scorer — answered>
- proxy-bias check: <criteria that proxy irrelevant attributes —
  named or "none found">
- omitted-but-important: <criteria surfaced by prompting that
  weren't volunteered>
- decisive-variable coverage: asked N/N — <skipped ones named,
  with which cells stay ungraded because of them>
```

## matrix.md

```
## Universe
method: <how the candidate set was generated>
coverage: considered N → shortlisted M → excluded K
excluded: <one line each — the gate or reason>

## Gates pass
| candidate | gate results | verdict |
casualties-flagged: <dominant-elsewhere candidates killed on one
gate — the reader may loosen it>

## The matrix
| criterion (weight) | cand-A | cand-B | cand-C |
cell format: value · source · grade · as-of
- absolute scales only — never set-relative normalization
- evidence-quality column rides every row
- unverifiable = ∅ marked — empty is data
- near-dominated rows: flagged, not silently listed

## Rank
point ranking: <order>
rank-distribution: | candidate | P(#1) | P(top-2) |
sensitivity: <the cells whose uncertainty flips the top rank>
tradeoff narrative: <why the ranking lands this way — the story
the numbers abbreviate>
```

## The honest tail — required, never empty

```
unverifiable: <cells that stayed empty + what would fill them>
flips: <what new fact changes the top rank>
ceiling: <domain's known limit — e.g. "stock-picking is low-
validity: this screen measures criteria fit, not future returns">
```

## Rules the artifact enforces

- Every cell: `value · source · grade · as-of` — a cell without a
  source is a vibe; a vibe in a matrix is a lie in a table.
- Score never stands alone — the tradeoff narrative is required;
  mechanical tally without the story fails the artifact.
- Bear case rides every shortlisted candidate — the strongest
  single reason it fails.
- A matrix that is mostly empty cells is a valid deliverable —
  it means "the evidence doesn't support this question yet",
  which is the answer.
