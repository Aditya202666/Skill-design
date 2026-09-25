# scenario-matrix.md — building the matrix from the map

A fixed checklist gets pattern-matched; a matrix *generated from this diff*
gets hunted. Build it in Pass 3, from the change-surface map — never from a
generic template.

## Construction

1. **Rows come from the map.** Each changed predicate, each new branch,
   each entry point, each trust crossing, each write, each removed guard
   spawns rows. A changed `if` splits the world — both sides are rows.
2. **Axes** — the scenario's coordinates, chosen per row:
   - *input*: the value(s) entering (see A-1 partition list)
   - *state*: what the store/memory/filesystem already holds — including
     steady-state (already-X) and lifecycle (becomes-X, X→null→X)
   - *environment*: which condition value (flag on/off, mode strict/lenient,
     version, timezone, platform)
   - *scale*: counts that cross limits mid-stream
   - *timing*: retries, ordering, races, timeouts, stale clocks
3. **Every row carries a predicted break.** Not "test empty input" —
   "empty input → probably passes the guard that assumes ≥1 item →
   divide-by-zero in the aggregate". Tracing the mechanism into the row
   means a confirmed row arrives already diagnosed — and a clean row
   disproved a real suspicion rather than observing nothing caught fire.

## The row grammar

`| # | scenario | axis | predicted break | who notices | verdict |`

Verdict after tracing: `CONFIRMED` (becomes a finding — carries evidence),
`DISPROVED` (the mechanism doesn't hold — say why), `UNVERIFIABLE` (needs
runtime/data you don't have — lands in "Not checked", not in findings).

## Row inventory (pick per map, report what you skipped)

- **Boundary**: each comparison in the diff — `<` vs `<=`, off-by-one in
  slices/pagination/LIMIT, the value exactly at the limit and one over.
- **Empty/null/missing**: the absent key, the empty collection, the null
  that arrived today.
- **Malformed**: wrong type, over-limit length, unparseable, half-present.
- **Sparse**: first record has all keys, later records don't (and reverse).
- **Duplicate/replay**: same input twice — second run must be a no-op or a
  deliberate effect, never an accident.
- **Partial failure**: second batch fails — state of batch one? Who knows?
- **Lifecycle transitions**: deleted thing returns; value→null→value.
- **Steady state**: stays-deleted/empty/locked stays quiet on every re-run.
- **Case/encoding**: `Blue`→`blue`, accents, emoji, same-meaning JSON with
  different key order, timezone-shifted timestamps.
- **Scale**: the batch that crosses the limit mid-stream; N items in a
  design that assumed a handful.
- **Out-of-scope neighbor**: the excluded resource/platform/store — verify
  unchanged (B-1's row; always at least one).
- **HAZOP sweep** on each changed step: does X happen *not at all*, *too
  much*, *partially*, *with extra effects*, *in reverse order*, *at the
  wrong time*, or is a *different thing substituted*? Omission and ordering
  bugs live here.
- **Invariants**: name 1–3 things that must hold before AND after (counts,
  money, permissions, ordering, idempotence). The old implementation is the
  cheapest oracle — where intent is "same behavior", divergence is a bug.
- **Loop & pagination termination** (for any loop whose exit depends on
  data): empty first page; exact multiple of page size (last page full,
  next page empty — a sentinel-equality exit `=== pageSize` has a built-in
  break here); short page; cursor not advancing (infinite loop); error
  body inside HTTP 200; no max-iteration/timeout; rate-limit mid-loop;
  provider changes page size.
- **Retry replay**: second execution of everything before the failure —
  enumerate *every* artifact the retried region writes (scratch files,
  temp files, counters, id-lists, partial DB writes — not just the
  obvious one), and ask of each: does attempt N+1 start clean or inherit
  attempt N's leftovers? The composition matters more than any single
  artifact. Plus the inverse — a skip-on-retry guard that can drop a
  side effect that never happened on attempt one. A value read before
  the mutation and used to decide the retry is a stale snapshot.
- **Activation pairs**: for each new check/guard/throw the diff adds,
  name the other changed or new paths it now executes for the first
  time — then run one row where both fire. Two correct-looking changes
  compose into a deterministic failure when fix A only matters once
  fix B works.
- **Mid-iteration side-effect failure**: item N fails after items 1..N-1
  committed — persisted state, who knows, does re-run duplicate or heal,
  does one bad row stall the whole batch and for how long.

## What the matrix is not

It is not "did tests exist" and it is not a generic list — it's the record
of which worlds the change was traced through. A review that can't produce
rows for a logic-bearing diff didn't map the change.
