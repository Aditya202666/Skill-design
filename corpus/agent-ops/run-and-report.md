---
topic: agent-ops/run-and-report
sources: [internal canon — distilled from the design repo's run-artifacts-convention.md + the per-skill embedded copies this file replaces (14 skills, ~770 lines); close contract revised 2026-12-05 after requester report that six-block closes were unclear and too big — action-first shape per corpus explanation/output-styles.md (i-have-adhd mechanism→rule map) + explanation/reader-cognition.md (working-memory, given-new, seductive-details)]
last-verified: 2026-12-05
coverage: [work/ layout + gitignore duty, manifest card + living sections, runs file-vs-dir rule + header/report skeleton, work/index.md + _shared + append-vs-curated, per-skill working-artifact table, Git&MR workflow (7 rows), evidence grades, assumption register, extraction-coverage numbers, clean-hands claim, scratch tests/, resume rule, the close contract (5 blocks, action-forward)]
boundary: does NOT cover what a run should DO — each skill's procedure owns that. Does NOT cover MR-description or test-steps content formats (those skills own their output contracts; only their work-dir drops follow this). Does NOT cover novel-* pipeline state (own convention). Per-skill run-dir contents are named in each SKILL.md, not here.
---

# Run artifacts + reporting — the shared convention

Load once per session when a run creates `work/` artifacts or closes
with a report — skip the read if already in context this session.
This file is the single source: skills cite it, they do not copy it.

## 1. `work/` layout — grouped by unit of work

```
<workspace>/work/
  index.md           ← entry point: item table + shared-knowledge
                       sections (db connections, environments, test
                       recipes, repo quirks); a section >~50 lines
                       splits to `_shared/<topic>.md`
  <item>/            ← one dir per unit of work (mr-1234, issue-89,
                       PROJ-456, else kebab slug)
    manifest.md      ← THE CARD — written-once header + living sections
    at-risk.md       ← shared at-risk use-case list (coder 5b /
                       reviewer S-0 / tester T0 build it once, later
                       skills extend)
    runs/
      NN-<skill>.md  ← ONE file per run; dir form `NN-<skill>/` ONLY
                       when the run ships extra artifacts
    mrs/<slug>/      ← per-MR deliverables when MRs exist
```

- `NN` = two-digit sequence within the item; check `ls runs/` before
  picking — two tabs must not claim the same number.
- Top dir is `work/`; if the workspace already uses it, `.devin/work/`.
- **This is the only layout** — no flat dumps, date dirs, or invented
  filenames. Old `.devin/runs/` dirs are historical; resume starts a
  fresh item dir.

## 2. Run setup — every run, in order

1. **Gitignore the work dir** — check `.gitignore`; append `work/`
   (create the file if none). The one repo file a run may modify
   outside its task; the report names it. Read-only skills: this is
   the sole exception to their no-edit fence.
2. **Ticket on record** — the item manifest carries ticket
   name/number + details (file path or the ask verbatim), or
   `none — ad-hoc`, plus links. A ticket that lives only in chat
   dies with the conversation.
3. **Branch names** — a branch the run creates is named for the
   ticket (`engg-3306`) or a clear kebab slug. Never `fix`, `patch-1`.
4. **Base is chosen, not defaulted** — `git fetch origin`, then
   `origin/beta` (or `origin/master` for domain-scoped/named-master
   work — §3). Never branch from local HEAD. Repo has no
   `origin/beta` → the base rule is inert; say so in the manifest.
5. **Read `work/index.md` + the item's `manifest.md` before
   starting** — previous sessions' memory; skipping it re-discovers
   what was already written down.

## 3. Git & MR workflow — the base is part of the change

Every run that branches, commits, pushes, or touches an MR:

1. **Fetch before you inspect** — `git fetch origin` before checking
   code, reproducing, or verifying. Bug behavior → check
   `origin/master`; new development → `origin/beta`; vague about
   where it lives → check both (present on one base only is a
   finding).
2. **New branches come from a base, never HEAD** — default
   `origin/beta`; exceptions: the ask names a base, or the change is
   domain-scoped (an `if` guard, domain-keyed config, one-domain
   path) → `origin/master`. Already on the ticket's branch → stay.
3. **`master`/`beta` never receive a commit** — no direct commits,
   no cherry-picking onto them. `git branch --show-current` ∈
   {master, beta} → stop, branch first. A fix that must reach master
   gets a branch *from* master + an MR.
4. **A branch with an MR gets its state checked first** — fetch;
   merged (forge tooling or `origin/<base>` contains the tip) → the
   follow-up is a NEW branch + new MR + new card row; remote moved
   → update local before adding, never blind-push. Update the row's
   `status`/`last-checked`.
5. **Nothing gets commented on an MR without an explicit ask** —
   output stays in chat/`work/` until told to post.
6. **Every raised MR lands in the card's MRs table at raise time** —
   written when created, not at run end.
7. **The final diff gets a `reviewer`-skill pass before the MR
   relies on human review alone** — the combined diff against the
   real base for multi-ticket MRs, not per-ticket reads.

## 4. manifest.md — the card

Header written ONCE by the first run (ask, ticket, source, links,
scope, assumptions) — never edited. Living sections every run keeps
current: **Where it stands** (state · blocked on · next action ·
the thing a cold session must not redo) · **Bugs & findings**
(table: # · bug · where · state · evidence) · **MRs** (ledger rows,
only when ≥1 MR) · **Test & connect** (pointers to existing docs +
this-session finds: connection names never secrets, repro commands,
quirks) · **Given/inputs** · **Plan** (one line → latest plan.md,
only when a plan run exists) · **Runs** (NN · skill · date ·
verdict — every run appends) · **Comments** (append-only, newest
bottom: date · source · comment/decision · status).

Card rules: pointer-first (cite path+section, never copy big state)
· no secrets inline · no double bookkeeping (MRs table = MR ledger,
Runs index = run list) · **every run's second-last act** = update
the card's living sections + the item's `index.md` row before
closing.

## 5. runs/NN-<skill> — one file per run

File form `runs/NN-<skill>.md` unless the run ships extra artifacts
(ledger, plan, coverage, hunt-table) → dir form `runs/NN-<skill>/`
with `report.md` inside. **Header first** (document before changes),
report appended at close:

```markdown
# Run NN — <skill>
- started: <ISO-8601> · item: ../manifest.md
- this run: <scope delta / trigger>
- assumptions: <new to this run>

# Report — <skill> — run NN
- finished: <ISO-8601> · verdict: <scale>
- links: <MR/issue URLs> · artifacts: <files produced>
```

Shared fields (ask, links, source) live in the card — never
duplicated. Runs never overwrite each other; plans are preserved
plural (each plan run its own dir; the card's `Plan:` line points
to latest). Descriptions/test steps are per-MR current text
(`mrs/<slug>/`, latest overwrites).

Per-skill working artifacts (inside the run dir or item level):
executor-reconciler → `ledger.md` · debugger-deep →
trigger artifact + `coverage.md` · debugger-survey → `coverage.md`
· reviewer → `hunt-table.md` when hunts exceed response size ·
plan-* → `plan.md` (never overwritten) · mr-description/test-steps
→ `mrs/<slug>/` per MR · coder → run file suffices.

## 6. work/index.md — the root layer

Item table (`item · ticket · state · last run · open thread`) +
shared-knowledge sections. Every run updates its item's row at
close. New topic in shared knowledge = a ruling noted in the card's
Comments, not an invented filename.

**Append-only vs curated** (concurrent tabs): Comments, MRs rows,
Runs rows are append-safe; Where-it-stands/Bugs/index rows are
last-writer-wins rollups — facts live in append sections.

## 7. Gitignore + scratch tests

`work/` gitignored per §2.1 — committed `work/` is a violation.
Scratch probes/tests live in `tests/` at repo root, gitignored like
`work/`; a real committed `tests/` dir → use `work/tests/` instead —
never hide real tests. Shipped tests belong in the repo's own test
layout with the diff.

## 8. Evidence grades — shared vocabulary

| Grade | Meaning |
|---|---|
| `executed` | a probe/command ran and its output was seen |
| `traced` | followed the real path end to end, callees included |
| `reasoned` | derived, not checked — a finding against the run when a probe was reachable |
| `assumed` | unverified — requires owner + named check; never rounds up |

`reasoned`/`assumed` on a load-bearing claim while a probe was
reachable is a finding, not a grade. Material assumptions cap the
verdict — no "done"/`complete`/`ship` while one sits unprobed.

**Extraction coverage** — every extract-then-grade step reports its
surface as a number: claims found N (method), obligations N,
consumers N sites, files read N/M. An unstated surface can't be
audited.

**Claims need a mechanism, not adjectives** (superpowers
verification-before-completion + done-is-a-claim/checking-delivery):
each status claim maps to what would prove it — and what doesn't:

| Claim | Requires | Not sufficient |
|---|---|---|
| tests pass | test command output, 0 failures, this run | previous run, "should pass" |
| build succeeds | build exit 0, this run | linter clean, logs look fine |
| bug fixed | the original failing case now passes | code changed, assumed fixed |
| work complete | the acceptance checks, run + read | the diff exists, the report says so |
| sent/delivered | destination read-back or receipt matched to THIS attempt | a send command ran, a status flag says saved |

For delivery claims the states stay separate — prepared ≠
attempted ≠ acknowledged ≠ published ≠ consumer-checked; an
acknowledgement is not publication, a matching hash is not a
working render. Report the furthest state actually observed; the
gap to the next state is named, not implied.

**Clean hands** — a run from a read-only skill ends with the
checkable claim "no repo files modified outside `work/` + the
`.gitignore` entry", verified by `git status`, not asserted.

## 9. The close — the message is the deliverable

The closing chat message is what the requester reads; `report.md`
is the annex. **Plain English only** — a non-technical reader must
follow it: everyday words, no jargon (a term that can't be avoided
gets a one-line plain explanation on first use), short sentences,
bullet points, file/code references as links. Paths, commands,
grades, counts stay exact — the language around them simplifies.

Five blocks, in order — the reader's first question is "what do I
do" and "what happened", so the answer comes first:

1. **Bottom line** — what state the work is in, one line:
   done / blocked / needs your decision. Context rides inside it
   ("fixed the sync bug — done"), not in a separate problem block.
2. **Your move** — what the reader must do next, or "nothing —
   it's handled". Numbered steps if more than one; each step one
   bounded action. First, not last.
3. **What got done** — the substance in plain bullets: what
   changed / what was found / what it means — behavior level, not
   mechanics. The skill's payload (findings, plan, verdict detail).
4. **What's not certain** — assumptions, open items, gaps: one
   line each with owner + the check that would settle it
   ("assumed: X — owner: you — check: Y"). An empty certainty-block
   still says so.
5. **Details** — pointer to `report.md` and artifact paths. The
   reader decides from this message alone; the annex holds the
   evidence, grades, and full lists.

Cover the subject end to end as a flow — every outside thing it
touches gets a bounded explanation or a named assumption; uncheckable
facts stated, never invented. **Thin is the failure, not length** —
but the answer leads: state → move → substance → uncertainty →
annex pointer.
