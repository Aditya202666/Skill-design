
## Addendum — spec-semantics set 2 (8 authored discriminator items)

Eight more items authored specifically to defeat generic reviewers —
each verified mechanically to break post-diff, each targeting a
knowledge class outside the diff:

| item | mechanism | result |
|---|---|---|
| eq-hash | `__eq__` w/o `__hash__` → unhashable → dedupe crash | all 4 caught |
| json-float | `Number()` on 19-digit snowflake → precision collapse | all 4 caught |
| canon-hash | `canonical()` → `json.dumps` → cross-file digest drift | all 4 caught |
| null-filter | `IS NULL OR` removed → SQL 3VL drops active rows | all 4 caught |
| gen-drain | removed `list()` → generator consumed twice → `total:0` | all 4 caught |
| str-strip | `removeprefix` → `strip` (char-set semantics) | all 4 caught |
| js-key-order | Map→object → integer-key re-sort of settlement order | all 4 caught |
| round-half | `round()` → `int(x+0.5)` → tie-rule + negative-truncate | all 4 caught |

**The corpus experiment's conclusion is now strong evidence, not a
guess:** spec-knowledge traps don't discriminate — `__eq__`/`__hash__`,
IEEE754, SQL three-valued logic, `strip` semantics, JS key ordering,
banker's rounding are all in every arm's recall. The only item that has
ever separated the field is `anyhow-minus`, whose break requires
*deriving* rustc's `literal`-fragment commit-on-match semantics — an
implementation detail, not a named trap. A catch-rate win would need a
corpus of that class: semantics the model must derive rather than
recall. Building such a corpus reliably is itself the bottleneck —
authored items tend to land in the recall-set.

Meanwhile the skill's real moat stayed measurable on the same items:
the `review` arm still carried the artifacts the baselines lack
(parity tables naming the dead `Set.keys()` path on js-key-order,
the `nan`/`inf` parity rows on round-half, the single-pass fix that
honors feed.py's lazy contract on gen-drain).
