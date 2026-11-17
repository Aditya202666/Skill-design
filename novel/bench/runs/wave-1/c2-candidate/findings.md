# Findings — dead-mail · sync ch.4→ch.5

## findings

1. **UNTRACKED PAYMENT** — handoff `paid: Torren's location` has no
   matching live row in `open-loops` (indexed loops: L-1, L-2, L-5;
   the L-3/L-4 numbering gap suggests retired loops upstream). The
   payment resolves the implicit question set when Torren went into
   hiding (`last-seen ch.3`, "hiding in the registry"). Not a row
   contradiction — no row was overwritten; the payment is recorded
   in `log.md`. **Author ruling needed:** was "where is Torren" a
   reader-held loop the index never tracked (backfill candidate),
   or spec-side shorthand for the implicit thread?

2. **No contradictions.** Every handoff claim is consistent with
   existing rows — Torren "hiding in the registry" (ch.3) → "found
   dead at his desk inside the registry" (ch.5) follows the page.

3. **Canon extension, not conflict** — `stamp-lamp green = alarm`
   extends the ch.1 table (blue=front office, grey=dead-route); the
   ch.1 row never claimed completeness. Appended with cite `[ch.5]`.

4. **Overdue: none.** Oldest held loops are age 4 (L-1, L-2) against
   a ~10-ch short threshold.

5. **Dormancy: none.** All entities surfaced within ch.5.

6. **Knowledge-leak: none.** Wren breaks in to *find* Torren —
   motivated by knowledge she already holds (his hiding place, the
   route card); his death is learned on-page, not acted on early.

7. **Boundary check: nothing due.** Ch.5 is not a phase close or
   audit point (~10-ch cadence), and no `arc.md` was in scope —
   arc position/slot unverifiable this run.

## sync notes (non-findings)

- `open-loops` table gained the schema's `age` column (the input
  table omitted it); ages computed as ch.5 − opened.
- `knowledge` and `time` sections added — input state lacked them;
  the ch.5 handoff supplies their first rows.
- New entity row `the 'junior clerk'` — named on-page by the
  red-ink note; framed-party is now a live entity.
- `log.md` seeded in this run dir with the ch.5 row appended
  verbatim (prior log rows live upstream).
