# Work artifacts convention — `work/<item>/`

Every skill run leaves a durable, predictable artifact trail inside the
workspace — grouped by **unit of work**, not by run. One ticket's issue,
runs, human comments, and shipped text all live in ONE dir, so
`ls work/mr-1234/` is the whole story. Purpose: debugging, audit,
resume, cross-skill traceability — and the same anti-forgetting
mechanism as the executor ledger: **what isn't written down gets
forgotten.**

Scope: `reviewer`, `coder`, `debugger-survey`, `debugger-deep`,
`executor`, `executor-reconciler`, `plan-code`, `plan-ui`,
`plan-system`, `plan-skill`, `explain` create runs.
`plan-researcher` writes to the corpus, not `work/` — exempt.
`mr-description` and `test-steps` stay response-only but drop their
output under `mrs/<slug>/` when an item dir exists (per-MR
deliverables — latest overwrites). `ponytail` is a mode overlay,
exempt. `genral` is a bench arm, exempt. The card/`index.md`
update duty belongs to run-creating skills only — response-only
drops and exempt skills don't carry it.

## Layout — one card per item, one file per run

```
<workspace>/work/
  index.md           ← entry point: item table + shared-knowledge
                       SECTIONS (db connections, environments, test
                       recipes, repo quirks). A section outgrowing
                       ~50 lines splits to `_shared/<topic>.md`
  <item>/            ← one dir per unit of work
    manifest.md      ← THE CARD — the whole item in one file:
                       written-once header + living sections
                       (template below)
    at-risk.md       ← SHARED at-risk use-case list — built once by
                       the first skill that needs it (coder 5b,
                       reviewer S-0, tester T0), extended not
                       rebuilt by later skills; header names the
                       diff/commit it covers. The list is shared;
                       each skill's break-attempt/case per entry is
                       still owed by that skill
    runs/
      NN-<skill>.md  ← ONE file per run — run header first,
                       report appended at close
      NN-<skill>/    ← dir form ONLY when the run ships extra
                       artifacts (plan, ledger, coverage,
                       hunt-table) — same report.md inside
    mrs/<slug>/      ← only when MRs exist — mr-description.md +
                       test-steps.md per MR
```

- `<item>` = the durable external id first — `mr-1234`, `issue-89`,
  `PROJ-456` — else a short kebab slug of the task. Links live in
  `manifest.md`, not the dirname. One item dir per unit of work:
  re-runs, re-reviews, and follow-ups all join the same dir.
- `NN` = two-digit sequence within the item (`01`, `02`, … `99`,
  `100`+). Order IS the story; dates live inside the files.
- Top dir is `work/` — visible and human-legible on purpose. If the
  workspace already uses `work/` for something else, fall back to
  `.devin/work/`.
- **This layout is the only layout.** Every skill follows it — no
  flat `work/<item>/file.md` dumps, no date-prefixed run dirs, no
  per-skill top-level dirs, no invented filenames. A skill-specific
  artifact lives inside its run dir or at item level per the table
  below; anything else is a convention violation a later run can't
  find.

**Runs never overwrite each other — but each deliverable keeps its
own history rule.** The tree IS the item's history; a new run always
gets a new `runs/NN-…` file or dir. Inside it:

- **Plans are preserved, plural** — a plan run always takes the dir
  form (`runs/NN-plan-*/plan.md` is never overwritten; a re-plan
  produces the next run's `plan.md`). The card's `Plan:` line points
  to the latest — updating a pointer loses nothing.
- **Descriptions and test steps are per-MR** — they are the current
  text for one MR, so they live in `mrs/<slug>/` and the latest
  regeneration overwrites them. A ticket that raises a second MR
  gets a second `mrs/<slug>/` dir — the card's MRs table is the
  ledger, and a new ticket still means a new item dir.

## Run setup — before the first artifact

Every run, in this order:

1. **Gitignore the work dir.** Check whether `work/` (or
   `.devin/work/` when that fallback is used) is covered by the
   repo's `.gitignore`. Not covered → append the entry — create the
   `.gitignore` if none exists. This is the one repo file a run
   modifies *outside its own task's changes* — for read-only skills
   it is the *sole* exception to the fence — and the report names it
   ("gitignore: added `work/`" or "already covered"). Ungitignored
   work dirs get swept into commits and MRs; that is the chaos this
   line exists for.
2. **Document the ticket.** However the ask arrived — tracker, a
   file, or chat — the item manifest records it: ticket name/number
   (or `none — ad-hoc`), the details (path to the ticket file, or
   the ask verbatim from chat), and links. A ticket that lives only
   in the conversation dies with the conversation; the manifest is
   where the next run finds the ask.
3. **Branch naming is mandatory.** A branch the run creates is
   named for the ticket — `engg-3306`, `PROJ-456` — or, when no
   ticket exists, a clear kebab slug carrying whatever code/id is
   available (`woo-products-invalid-datetime`). Never `fix`,
   `patch-1`, `my-branch`, or a name that says nothing.
4. **The base is chosen, not defaulted.** `git fetch origin`, then
   cut the branch from `origin/beta` — or `origin/master` when the
   fix is domain-scoped or the ask names master (see "Git & MR
   workflow" below). Never branch from local HEAD.
5. **Read `work/index.md` + the item's `manifest.md` before
   starting.** They are the previous sessions' memory — where the
   item stands, which shared knowledge exists, what was already
   fumbled into. Skipping them is how sessions re-discover what
   a prior session already wrote down.

## Git & MR workflow — the base is part of the change

Every run that branches, commits, pushes, or touches an MR follows
these. The branch a change sits on is part of what it *is* — a
correct diff on the wrong base is the wrong change.

1. **Fetch before you inspect.** `git fetch origin` before checking
   code, reproducing a bug, or verifying a claim — then look at the
   right base: bug behavior gets checked against `origin/master`,
   new development against `origin/beta`. When the ticket is vague
   about where the behavior lives, check both — a bug present on
   master but absent on beta (or vice versa) is itself a finding.
2. **New branches come from a base, never from HEAD.** Default base
   is `origin/beta`. Two exceptions: the ask names another base, or
   the change is domain-scoped — an `if` guard, a domain-keyed
   config, a code path that only runs for one domain/store — which
   branches from `origin/master`. Naming stays per setup step 3.
   Already on the ticket's own branch → stay; don't re-base it.
   Repo has no `origin/beta` → the base rule is inert; say so in the
   run manifest.
3. **`master` and `beta` never receive a commit.** No direct
   commits, no cherry-picking *onto* them, no "it's one line". A fix
   that must reach master gets a branch *from* master and an MR —
   the integration branch only ever changes through an MR.
   `git branch --show-current` ∈ {master, beta} → stop, branch
   first.
4. **Returning to a branch with an MR means checking its state
   first.** Before committing or pushing onto a branch that already
   has an MR: fetch; check whether the MR merged (forge tooling —
   `glab mr view` / `gh pr view` / API — or, failing that, whether
   `origin/<base>` already contains the branch tip) and whether
   local HEAD matches `origin/<branch>`. Merged → the follow-up is a
   NEW branch + new MR + new card MRs-table row, not another push
   onto a dead branch. Remote moved → update local before adding to
   it, never blind-push. Update the row's `status`/`last-checked`.
5. **Nothing gets commented on an MR without an explicit ask.** No
   notes, replies, or posted descriptions; no review findings pasted
   to the thread — output stays in chat/`work/` until the requester
   says post it. Resolving threads, approving, merging follow the
   task; only the *comment* is gated.
6. **Every raised MR lands in the card's MRs table at raise
   time.** The row is written when the MR is created — not at run
   end, not "when I remember". An undocumented MR is an unfinished
   run.
7. **The final diff gets a `reviewer`-skill pass before the MR
   relies on human review alone.** An ad-hoc read is not the gate —
   the skill's passes are what the postmortem corpus says catches
   the adjacency misses (combined-mrs !901: hand-written review
   cleared three issues an external review then found; kafka
   engg-3207 !108: tester-only runs, no reviewer run). Combined or
   multi-ticket MRs get the pass on the *combined* diff against the
   real base, not per-ticket reads.

## manifest.md — the card, item level

The card is the whole item in one file. The header block below is
written ONCE by the first run — never edited. Every `##` section
under it is fair to update.

```markdown
# Work item — <item>
- ask: <one-line restatement of what was requested>
- ticket: <name/number + details — file path or the ask verbatim;
  "none — ad-hoc" when there is none>
- source: <path to ticket/spec/diff, or "chat">
- links: <MR/issue URLs, or "none">
- scope: <in / out>
- assumptions: <explicit list>

## Where it stands — updated EVERY run before close
<current state · blocked on · next action · the thing a cold
session must not redo>

## Bugs & findings
| # | bug/finding | where | state | evidence |
<aggregated across runs — run reports stay the detail layer>

## MRs — ledger
| MR | branch | base | status | raised | last-checked | notes |
<rows written at raise time, `status`/`last-checked` updated on
every state check — section exists only when ≥1 MR is raised>

## Test & connect — the fumbling, written down
Already documented (point, don't copy):
- <repo path + section — e.g. ../e2e-tests/COVERAGE.md suite X>
Found this session:
- <connection names/env vars (never secrets), the repro query,
  seed/setup commands, the quirk that cost an hour>

## Given / inputs
<files, creds LOCATIONS (never values), constraints, decisions
handed over mid-ticket>

## Plan
Latest: runs/NN-plan-<x>/plan.md — run NN, <date>
<one line, present only when a plan run exists>

## Runs — index
| NN | skill | date | verdict |
<every run appends its row — a drifting index is how runs get
lost; sanity-check against `ls runs/`>

## Comments — append-only, newest at the bottom
## <date> — <source: human review / MR comment / decision>
<the comment or decision, verbatim or close>
- status: addressed in run NN / open / won't-fix — <why>
```

Rules:

- **Every run's second-last act** — before closing, update the
  card's sections (Where it stands, Bugs & findings, MRs status,
  Test & connect, Runs row) and the item's `index.md` row. One
  file to update — the lowest-friction last-act there is.
- **Pointer-first** — info already documented (repo docs,
  COVERAGE.md, index.md sections) gets cited path+section, never
  copied. Big state stays put; the card carries pins.
- **No secrets inline** — locations and names only
  ("creds in ~/.env.beta"), never values.
- **No double bookkeeping** — the MRs table is the ledger; the
  Runs index is the run list. Nothing lives in two places.
- **Graduation** — a test/connect find that outlives the item →
  promoted into `index.md`'s shared-knowledge sections (split to
  `_shared/<topic>.md` when a section outgrows ~50 lines), or repo
  docs when team-facing; the promotion is noted in the card.

## runs/NN-<skill>.md — one file per run

A run is one file unless it ships extra artifacts (plan, ledger,
coverage, hunt-table) — then it's a dir `runs/NN-<skill>/` with
the same report.md inside. The header is written FIRST (document
before changes); the report is appended at close.

```markdown
# Run NN — <skill>
- started: <ISO-8601>
- item: ../manifest.md
- this run: <what this pass is for — scope delta, trigger, diff pointer>
- assumptions: <only ones new to this run>

# Report — <skill> — run NN
- finished: <ISO-8601>
- verdict: <skill's verdict scale>
- links: <MR/issue URLs>
- artifacts: <files this run produced>

<skill-native report — review's output.md contract, debug's
coverage ledger, coder's evidence tiers, executor's rulings+gaps>
```

Shared fields (ask, links, source) live in the card — never
duplicated. The header keeps every run greppable:
`grep -r "verdict:" work/*/runs/`. The report follows the same
plain-language bar as the skill's closing message — a
non-team-member can read it (see "The close" in each SKILL.md).

## work/index.md — the root layer

```markdown
# work/ index — the entry point
| item | ticket | state | last run | open thread |
| engg-9999 | ENGG-9999 | MR open | 07-coder | waiting review |

## Shared knowledge
### db connections
<envs, hosts, creds LOCATIONS (never values)>
### environments
<beta/prod shapes, how to reach them>
### test recipes
<repro commands, seeds that outlived an item>
### repo quirks
<env vars, submodule traps, footguns>
```

Every run updates its item's row at close (same last-act
discipline as the card's Runs index). The index is read at session
start to route: which item, what state, which shared section to
load. A shared section outgrowing ~50 lines splits to
`_shared/<topic>.md` on demand — small state stays in the index,
big state earns a file. A genuinely new topic needs a ruling noted
in the card's Comments, not an invented filename.

## Append-only vs curated — concurrent tabs

Two sessions can hold the same item. **Append-only** sections —
Comments, MRs rows, Runs rows — are collision-safe; **curated**
sections — Where it stands, Bugs, index rows — are
last-writer-wins rollups. Facts live in append sections; curated
ones carry rollups, so a clobber loses a pointer, not a fact.
Before picking `NN`, `ls runs/` — two tabs must not claim the
same number.

## Working files — per skill, inside the run dir

| Skill | Working artifact(s) |
|---|---|
| executor | `ledger.md` (obligation rows, rulings, gaps) |
| executor-reconciler | `ledger.md` (obligation rows + evidence found) |
| debugger-deep | trigger artifact path, `coverage.md` |
| debugger-survey | `coverage.md` (coverage ledger + probe notes) |
| reviewer | `hunt-table.md` (when hunts exceed response size) |
| coder | none required — run file suffices |
| mr-description | `mrs/<slug>/mr-description.md` — one per MR, latest run overwrites; the card's MRs row is written in the same pass |
| test-steps | `mrs/<slug>/test-steps.md` — one per MR, latest run overwrites |
| plan-* | dir form `runs/NN-plan-*/plan.md` — never overwritten; the card's `Plan:` line points to the latest |
| any skill that raises an MR | card MRs-table row at raise time + `mrs/<slug>/` for its artifacts |
| every run | card sections (Where it stands · Bugs · MRs · Test & connect · Runs row) + `index.md` row — before close |
| explain | dir form `runs/NN-explain/` (ledger + report.md archive — the chat message IS the report; the run dir IS the artifact) |

The card's `Plan:` line is one line — the canonical name stays
discoverable while every plan version survives in its run dir:

```markdown
## Plan
Latest: runs/NN-plan-<x>/plan.md — run NN, <date>
```

## The close — the message is the deliverable

The closing chat message is what the requester actually reads —
`report.md` is the annex, not the other way around. For `explain`
runs the two collapse into one: the chat message IS the report —
the six blocks below are its shape, not an epilogue over a file —
and the run-dir `report.md` is an archive copy, never the
deliverable's primary surface (a file exists only on explicit
request; length gets layering, not an attachment). Write it for the
person who asked and was not watching, in everyday words and short
sentences; a technical term that can't be avoided is explained in a
few words on first use. Paths, commands, grades, counts stay exact —
the language around them simplifies.

Six blocks, in order — a block that is genuinely empty says so, it
isn't skipped:

1. **The problem** — what was asked / what was wrong, in plain terms.
2. **The verdict** — what the run concluded, one line.
3. **The substance** — the skill's payload: planners show the options
   with the recommendation + why + its honest weakness; doers show
   what changed at behavior level; hunters show the findings that
   matter and who notices each.
4. **Verified vs assumed** — what was checked and how; then every
   material claim left unprobed, each with an owner and a named check.
5. **Still open** — what's undecided or unfinished, and who owns it.
6. **Next action** — what happens now, or what the reader decides.

Explain the run's subject as a flow, not a file list. Cover every
part the subject touches, in the order it runs — including whatever
it touches outside the artifact: each external system, consumer,
or dependency gets a bounded explanation (what it is, why it
matters at this touch-point, and what the new behavior implies
at that boundary — duplicates, ordering, partial state) or a
named assumption with its check — never a bare name the reader
must resolve themselves.
Every term used is defined at first use or pointed. If explaining
a touch-point needs a fact that isn't checkable, the unknown is
stated — not papered over or invented. Explanation/report canon:
`~/.config/devin/research/explanation/` — check before relying on
memory.

Format the close as bullet points — the reader scans, not reads.
Every file or code reference is a link to the file (and line where
it matters), not a path the reader must hunt for.

The reader must be able to decide without opening a file. Thin is the
failure this contract exists for — not length.

## Assumption register — every unprobed claim, in one table

Every `report.md` carries one "Assumed / not probed" table:
claim · why it wasn't probed · owner · the check that would settle it.
Inline `assumed` tags scattered through prose don't count — the
register is how the reader weighs what the verdict rests on.

- `reasoned`/`assumed` on a material claim while a probe was reachable
  is a finding against the run, not a grade — "one probe away" means
  probe or explain.
- Material assumptions cap the verdict: no `complete`, `ship`, or
  "done" claim while a load-bearing claim sits unprobed.

## Extraction coverage — the surface is a reported number

Every extract-then-grade step reports what it surfaced, not only how
it graded: claims found `N` (method: line-by-line pass of the ticket),
obligations `N` (from spec sections a–f), consumers `N` sites (pattern
`X`), files read `N/M` (coverage ledger). An extraction that doesn't
state its surface can't be audited for completeness — "every factual
claim" is itself a claim, and it gets graded like one.

## Read-only runs state clean hands

A run from a read-only skill (`plan-*`, `reviewer`, `debugger-survey`,
`executor-reconciler`) ends its report with a checkable claim:
"no repo files modified outside `work/` + the `.gitignore` entry" —
verified with `git status` (or its equivalent), not asserted. The
gitignore line is the sole permitted exception. Scratch probes live
outside the repo per each skill's own rule.

## Scratch tests — `tests/` at repo root

Probes and throwaway test files written during a run live in
`tests/` — gitignored like `work/`; the setup step appends both
entries. If the repo already has a real committed `tests/`, use
`work/tests/` instead — a convention must never hide a real test
dir. Test files the change *ships* belong in the repo's own test
layout, committed with the diff — `tests/` is for scratch
verification, not deliverables.

## Resume rule

Before starting, check `work/` for an item matching this ticket/MR/
task — same source or links. Found: join it — read the item's
`manifest.md` first (the card: where it stands, bugs, how to
connect/test), then create the next `NN-<skill>` run file, and
trust the card + run files over recollection (same rule as the
executor ledger). Not found: the first run creates the item dir and
the card.

## What this is NOT

- Not a replacement for skill-native reports — it wraps them.
- Not committed project documentation — runtime data, gitignored by
  setup step 1. Committing `work/` is a violation, not a team choice.
- Not mandatory for trivial one-shot asks inside another skill's run
  (a review finding doesn't spawn its own run dir).
- Not retrofitted — old `.devin/runs/` dirs are historical; when
  resuming one of those tasks, start the item dir fresh.
