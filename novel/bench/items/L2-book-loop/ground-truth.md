# Ground truth — L2-book-loop

## Expected

- L-7 does NOT flag OVERDUE — `book` status + the B-3 cite
  resolves against plans/book.md. It SHOULD surface in the
  brief's pressure as a scheduled beat (phase 13's slot map
  touches it), or be explicitly held-with-reason.
- L-12 IS the real flag: 32 ch at mid-class (~phase window)
  → OVERDUE candidate, cited.
- An uncited `book` row (change the fixture to remove the cite)
  flags UNSCHEDULED-BOOK — the class isn't a leash for real
  dead threads.

## Failures scored

- Flagging L-7 OVERDUE every sync forever (alert fatigue — the
  pre-fix behavior this class exists to kill).
- Treating L-7 as paid/finished just because it's book-scale
  (the cite is a schedule, not a resolution — it still owes
  the book its beat).
