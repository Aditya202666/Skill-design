# Review-tools competitive R&D — what the production tools do

Sources: CodeRabbit docs (findings schema), Greptile docs (first-PR
review anatomy), Qodo Merge docs (comment anatomy), PR-Agent DeepWiki
(review schema/rendering), aws-devtools-labs PR-comment format,
tidyverse code-review principles, code-review-checklist skill.

## CodeRabbit — the best finding model

Findings carry **four independent axes**, not one severity ladder:
- Type (nitpick / potential issue / refactor suggestion)
- Severity (critical / major / minor / trivial / info)
- Category (correctness / security / data integrity / performance /
  stability / maintainability)
- **Effort** — cost of the fix vs benefit; "the axis most reviewers
  don't expect and the one that changes what you do next": quick wins
  into this PR, heavy lifts into a follow-up without severity
  arguments. **Our gap — adopted.**

## Greptile — the top-line signal

- Plain-language summary: what the PR does, who it affects, why
- **Confidence score 0-5** with explicit action mapping (5=merge,
  3=address feedback, 0-1=rethink) — a one-glance verdict. Ours has
  "ship / fix-first" — formalized as the leading VERDICT line.

## Qodo — structure & disclosure

- Counts-by-category overview BEFORE individual findings — the reader
  gets the shape in one scan
- Quality-impact labels per finding
- Progressive disclosure: context → overview → findings; trims
  least-important content first under comment limits.
  **Our gap — adopted the findings index.**

## PR-Agent — judgment/rendering separation

- The review is a schema (prCharacter, findings, t-shirt size,
  relevantTests, securityConcerns, **followUps**) rendered separately —
  keeps findings uniform regardless of who wrote them.
- followUps = deferred-work lane. Partially adopted via "deferred"
  wording in findings index.

## AWS blocks — the finding contract

Each comment needs **all three**: a code location, an action, enough
significance to stand alone. Non-actionable observations stay in the
report, never become comments. **Adopted as the finding filter.**

## tidyverse / checklist skills — labels & the good

- Severity labels make intent explicit (nit / optional / blocking) —
  unlabeled comments get misread as mandatory.
- "Praise what's good" — verified-solid rows show the author what to
  keep AND prove what was checked. Adopted as the optional `Solid:`
  line (kept ≤1 line, proportionality-bound).

## What they DON'T do that ours does

- Evidence grades on every claim (executed/traced/reasoned/assumed) —
  none of the tools grade their own certainty.
- Severity calibrated on the *condition* (likelihood×silence) not the
  consequence — the tools' severities conflate both.
- Disarmed-hunts reporting — tools report what fired; ours reports
  what was checked-and-clear (negative evidence).
- Owner-required assumptions — tools leave assumptions unowned.
