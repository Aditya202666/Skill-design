# state-schema.md — the 3-file layout

Three files per novel, each with a different read pattern —
living (always loaded), position (brief + sync), log (append,
rarely read). The split IS the bloat answer: state stays small
because it's the working set, not the archive.

## `novels/<slug>/state.md` — living state (~1–2 pages, bounded)

Seven sections. Every row carries a cite — `[ch.N]` · `[premise]` ·
`[audit]` · `[backfill]` · `[book]` — a row without one is invented
state.

```markdown
# State — <novel slug> · as of ch.N

## open-loops          ← live questions the reader holds
| loop | opened | last-paid | age | status |
| L-1: who filed Wren's death | ch.1 | — | 1 | held |
| L-2: what's in the letter | ch.1 | — | 1 | held |
| L-9: why the lamps chose her | ch.4 | — | 18 | book —
  due cites book.md beat B-3 |
(thresholds: short ~10ch · mid ~phase · long ~arc — OVERDUE
flags here, killed loops archive to log. Status `book`:
book-scale held loops — `due` cites a book.md promise-beat or
the arc's exit-promise instead of a chapter window; escapes
the age thresholds but the cite must resolve — an uncited
`book` loop flags like any unscheduled promise.)

## promises            ← hooks fired, payments owed
| promise | seeded | due | status |
| the route comes to her door | ch.1 | next ch | armed |

## canon               ← RULES-class only: facts that constrain
                        what CAN happen — mechanics, cost models,
                        laws, named terms in active use (the set a
                        sketch can violate). Texture/lore facts —
                        what things ARE like — migrate to
                        canon-archive.md at phase close.
| fact | cite |
| stamp-lamp: blue=front office, grey=dead-route | ch.1 |
| senior couriers sign blue | ch.1 |
| a filing stands until struck | ch.1 |
(split test: "could a new chapter VIOLATE this" → rules-class
stays live; "could a reader only RELEARN it" → texture,
archive-able. A texture fact that keeps getting violated on
page re-arms into rules-class.)

## entities            ← one line when it acts; depth when recurs
- Wren — night courier · at her hall · carrying the letter,
  satchel · knows she's filed, the signer | last-seen ch.1
- Torren — senior courier, her teacher · signed the filing ·
  unexposed | last-seen ch.1
- the Registry — files deaths, runs the routes | surfaced ch.1
(orgs/places/items take rows the same way; dormant ~10+ ch
sinks below)
## dormant             ← ~10 rows max; deeper dormancy sinks to
                        cold-cast.md (row · last-seen · cite).
                        Before writing a returning entity: grep
                        cold-cast.md + log.md — the prior-render
                        rule covers the cold path too.

## knowledge           ← the matrix — secrets only
| fact | reader | knows | must-not-know | shown |
| the signer is Torren | yes | Wren, Torren | — | ch.1 on-page |
| who ordered it | suspects Torren | Torren?, whoever sent
  the letter | — | — |

## time                ← in-world clock + timers
| date | ch.2, early hours | Wren's route runs to dawn |
(timers: travel ETAs, recovery windows, deadlines)

## reader-state        ← what the reader holds (probe-verified)
| held loops | who filed her · what's in the letter · the door |
| secrets aware | Torren's hand (marked), the letter (marked gap) |
```

## The cold files — where bounded rows go (never deleted, cited)

- `canon-archive.md` — texture/lore facts migrated at phase
  close, grouped under phase headers, cites kept. Greppable;
  never loaded whole.
- `cold-cast.md` — entities past the dormant cap: one line per
  entity — name · last-seen ch.N · one-line state · cite.
- `chapters/ch-NNN.md` — the shipped pages; the audit's page
  source (reverse-derive reads the last 3–5 from here).

## `novels/<slug>/progression.md` — the numbers ledger
(LitRPG/systems novels only; skip it for books without stats)

Numeric surfaces live here, not in state.md — numbers grow, and
they're the most arithmetic-checkable surface the book has
(`tools/progress_check.py` audits them mechanically).

```markdown
# progression — <novel slug>
| entity | metric | value | last-changed |
| MC | level | 2 | ch.14 |
| MC | grow-cost pool | 40 essence | ch.14 |
| spore-worker | count | 12 | ch.9 |
```

Rules: current values only — history lives in log deltas. Every
row carries a cite; a metric that changed needs a cause (the
chapter that moved it). A handoff delta naming a metric the
ledger never tracked = `MOVED-WITHOUT-ROW` finding.

## Growth audit — every row class has a bounded path

| section | bounded by | cold path |
|---|---|---|
| open-loops | paid/killed migrate out; `book` loops cite-required | log.md |
| promises | paid/retired drop at phase close | log.md |
| canon | rules-class only; texture migrates at phase close | canon-archive.md |
| entities | dormancy sweep ~10 ch; dormant section caps ~10 | cold-cast.md |
| knowledge | secrets only; dead secrets drop | log.md |
| time | current window only | log.md |
| reader-state | current held only | — |
| progression | current values only — history in log deltas | progression.md |


## `novels/<slug>/arc.md` — position (~½ page)

```markdown
# Arc — <novel slug>
book: arc N of M — <this arc's capital-P job, per plans/book.md>
spine: <the arc's driving question/claim, one line>
arc-question: <what this arc is about>
phase: N — <this phase's question>
slot: K/N — <where this chapter sits>
planned-peak: <the phase's planned high point — escalate vs
  last phase's>
types-used: [spike, descent, turn, ...] — the rotation record
escalation-ledger: ch.5 peak <it> · ch.9 peak <that> — peaks
  must rise; a second peak below the first flags

## lookahead — what upcoming slots need, seed-by-when
| <entity/place/mechanic> | needed by slot N | has: row |
  spec | nothing → <route: novel-entity> |
```

## `novels/<slug>/log.md` — append-only history

One row per chapter — the summarizer spec + the state deltas:

```markdown
| ch | plot | reveals | arc | setups | cliffhanger | deltas |
| 1 | sort→letter→registry→entry→route sheet | she's filed;
  Torren signed; door last | descent+turn | letter unopened,
  the signer | she walks to her own door | +L1..L3, +canon(4),
  +ent(Torren), reader→{L1,L2,L3} |
```

The log is never loaded whole — it's the audit trail, the
backfill source, and the prior-render lookup (a shipped detail
binds even where a state row is silent: grep before inventing).

## The discipline

- **Bounded by law, not hope:** state.md ~1–2 pages — the
  working set, not the archive. Dormancy + paid-migration +
  compaction are the mechanism; a file that grows is the
  failure, not the cause.
- **Compact at boundaries:** at phase close, aged-out rows sink
  to their cold files (with their cites) — `paid`, `resolved`
  rows drop to log; canon texture migrates to
  `canon-archive.md`; dormant entities past the ~10-row cap
  sink to `cold-cast.md`.
- **Every row earns its cite.** Pages → handoffs → rows; never
  rows → invented facts.
- **The log is the backstop.** Rendered prose is canon even
  where a row is silent — when an entity recurs, the log
  answers "what did we already say about X" before the state
  file's silence becomes invention.
