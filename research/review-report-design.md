# Report design R&D — the writing canon applied to review output

Sources: BLUF (military/exec writing), inverted pyramid (journalism),
Stanford CS181 technical-writing guidelines, Navy report-writing ch.9,
progressive disclosure (docs design), tidyverse comment labels, AWS
blocks filtering criteria.

## The canonical rules

1. **Conclusions before rationales** — never a mystery story. The
   reader decides to read further from the first paragraph; decision-
   first, evidence-after.
2. **BLUF** — the bottom line is a decision or ask, not a summary of
   topics. "Ship" or "fix N,M first" — not "this change modifies X".
3. **Inverted pyramid / progressive disclosure** — each unit answers
   in decreasing specificity: verdict → index → findings → machinery.
   A reader who stops anywhere still has the most important thing.
4. **Scannability** — headings are a roadmap; tables for parallel
   data; whitespace around sections; uniform formatting so the eye
   can skip.
5. **Executive-summary proportionality** — summary ≤ ~1/10 of the
   report; a one-line diff gets a one-line report.
6. **Labels carry intent** — severity/type labels prevent authors
   misreading everything as mandatory.
7. **Filtering rule** — a finding must be locatable, actionable, and
   significant; observations that can't be acted on are notes, not
   findings.

## Applied to our output — what changed

- VERDICT moved to line 1 (was: last). The reader's question is "can I
  ship?" — answer it first.
- Findings index table added — `# · severity · file:line · one-liner ·
  effort` — the shape of the whole review in one scan (Qodo's counts
  insight, in table form).
- Findings ordered BLOCKER → HIGH → MEDIUM → LOOK, numbered stable so
  "fix 2 and 5" works (was: numbered, order unstated).
- **Effort axis** on each finding (quick | moderate | heavy) —
  CodeRabbit's differentiator; turns "how bad" into "what now".
- Filtering rule codified: location + action + significance, else a
  note under Coverage, never a numbered finding.
- `Solid:` line — verified-good patterns the author should keep;
  doubles as proof-of-check. Optional, one line.
- Machinery (hunts / not-checked / ledger / held-back) grouped under
  Coverage — the supporting layer, after the findings.
- The whole report inverts to: VERDICT → change-summary → top-risk
  assumptions → index → findings → coverage. Each layer is safe to
  stop after.
