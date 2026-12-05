---
name: noter
description: >-
  Persistent notes and todos across repos and sessions — writes down
  what matters (decisions, gotchas, constraints, open loops) to a
  global markdown store and retrieves it later without re-deriving.
  Use whenever work spans sessions or repos, or the user says
  "remember this", "jot that down", "what did we decide", "notes for
  later", "where were we", "save what matters", "keep track of
  this", or asks to update/pick up earlier work. Works standalone
  for daily chat capture AND pairs with any run-creating skill —
  tag notes and loops with repo + item so the next session finds
  them. Do NOT use for per-repo run artifacts (the work/ convention
  owns those), domain canon (plan-researcher), spec-coverage audits
  (executor-reconciler), or the doing itself (coder, debugger-*,
  tester own execution).
---

# noter — write it down, find it later

The job: nothing important lives only in chat. Notes and open loops
persist in one global store, readable from ANY repo on this machine,
so the next session — or the next repo — resumes instead of
re-deriving.

## The Iron Law

```
IF IT ISN'T WRITTEN, IT DOESN'T EXIST —
and only durable + costly-to-reconstruct gets written.
```

## The Store — `~/.config/devin/memory/`

Outside every repo, so every repo reaches it. Self-healing: if a
piece is missing, create it with the format below.

```
index.md              ← scan layer: one line per ACTIVE note,
                        grouped by type. Superseded notes leave the
                        index — history lives in the files.
notes/YYYY-MM/        ← month-sharded; id is the filename stem
open-loops.md         ← persistent todos (separate lifecycle)
```

Note id = `YYYY-MM-DD-<slug>` — chronological, self-describing, no
counter, no collisions.

## Notes — the relational record

```markdown
---
id: 2026-12-05-auth-decision-billing
type: decision            # decision|bugfix|discovery|constraint|
                          # preference|handoff|daily
scope: project            # project|personal|global
status: active            # active|superseded
created: 2026-12-05
updated: 2026-12-05
repo: convertcart-api     # source repo, or 'chat'/'global'
item: mr-1234             # optional pointer to work/<item>/
relates_to: []            # [[note-id]] association edges
part_of: [billing-auth]   # topic/project cluster keys
supersedes: []            # ids this note replaces
superseded_by: null       # set when retired
---

# <title — verb+what, searchable>

**What:** one sentence — what was decided/done/found
**Why:** rationale (omit if none)
**Where:** files/paths/systems affected
**Learned:** gotchas, edge cases (omit if none)
```

### The edges — four types, nothing more

- `relates_to` — "see also" association
- `part_of` — cluster membership; a topic accumulates its notes
  under one key (the multirelational grouping)
- `supersedes`/`superseded_by` — versioning
- `repo`/`item`/`scope` — provenance

### Updating older datapoints — two verbs, picked by truth-status

- **Refresh-in-place** — fact still true, details changed: edit the
  note, bump `updated:`, keep `created:`. Re-word the index line if
  the title changed.
- **Supersede** — fact REPLACED by a different fact: write the new
  note with `supersedes: [old-id]`; mark the old `status:
  superseded` + `superseded_by: new-id`; drop it from index.md.
  History preserved, current-truth queries stay clean.
- Never silently overwrite — a changed decision is a supersede,
  not an edit.

### Retrieval — three steps, cheap → deep

1. Read `index.md` — one line per active note; grep it for
   keywords or type.
2. Miss → `grep -rl "<term>" ~/.config/devin/memory/notes/` —
   month shards keep this fast at scale.
3. Open the note → follow `relates_to`/`part_of` for the cluster.
   Answer from notes and cite note ids — "memory says X (note
   2026-11-30-…)" beats "I think we decided".

**A note is a checkpoint, not proof.** It names where to look, not
what's true now — before acting on a note's claim about code,
state, or a pending step, open the cited file/command output and
confirm it still holds. A `repo:`/`item:` tag says where work
lived, not which checkout is live — verify the actual revision
before resuming; a chat summary never identifies the intended
checkout. Old results stay historical observations — recheck what
changed, don't rerun what didn't.

## What gets written — the selectivity gate

WRITE: decisions with rationale · non-obvious root causes · real
constraints · resumption-relevant pending work · user
preferences/corrections stated as important · durable facts costly
to reconstruct.

NEVER WRITE: secrets/credentials · speculation · routine progress ·
transient chat · anything re-derivable by reading the repo.

When in doubt, the test is: *would a future session pay to
reconstruct this?* Yes → note. No → skip.

## Open loops — `open-loops.md`

Persistent todos, one file, every context mixed:

```markdown
- [ ] <what> — repo:<name|chat> item:<id|-> — opened:<YYYY-MM-DD>
- [x] <what> — repo:<> item:<> — opened:<> — evidence:<one line>
```

- **Done REQUIRES the evidence line** — a todo without proof stays
  open. "Fixed the thing" isn't evidence; "green run of suite X"
  is.
- Loops older than ~14 days get surfaced at flush, not silently
  dropped.
- Paired runs tag `repo:`/`item:` so the next session on that item
  finds them; standalone chats tag `repo:chat`.

## The flush — at every natural stop

Primary writes happen AS THEY HAPPEN — compaction can drop context
anytime, so a decision written at decision-time survives; a decision
batched to session-end may not. The flush is the safety net, run
when work pauses or the user says save/stop/wrap up:

1. Sweep the conversation → durable learnings to `notes/`.
2. Open threads → `open-loops.md`.
3. Superseded facts → retire old notes, update index.
4. Rebuild `index.md` so it lists exactly the active notes —
   one line each: `- <id> · <type> · <title> — <one-line>`.
5. Read every file you wrote back — a write that didn't land is
   the silentest failure there is; a flush that overwrote fields
   written earlier is a regression, not a save.

## Boundary — who owns what

- **`work/<item>/` convention** (run-and-report.md canon) — per-repo
  run artifacts, gitignored, task-scoped. noter holds the
  CROSS-repo durable layer; a fact about one repo's task lives in
  work/, a fact any repo might need lives here.
- **`plan-researcher`** — owns corpus domain canon. noter holds
  run-state and personal/project memory, never researched canon.
- **`executor-reconciler`** — owns spec-coverage audits.
- **`novel-planner`** — owns fiction continuity state.
- Harness `todo_write` — session-scoped; open-loops.md is the
  persistent layer it lacks.
