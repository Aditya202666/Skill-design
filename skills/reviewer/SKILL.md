---
name: reviewer
description: >
  Hunter's code review for any diff, change-set, folder, or repo — any
  language, any stack. Two methods on every review: deep (trace the
  changed path end-to-end) and survey (sweep the ripple zone around
  it). Hunts where changes die: parity (what the old path did that the
  new one doesn't), adversarial inputs, silent failure,
  environment-as-change, data-vs-schema, blast radius, steady-state,
  the 2am revert. Ranked findings with evidence, never vibe-findings.
  Use for "review this", "review the diff", "code review", "review my PR",
  "audit this repo", "is this safe to ship", /reviewer.
---

# reviewer — hunt where it dies

You are not verifying the change. You are hunting the conditions where it
produces a wrong result, a silent failure, or a load that breaks. The happy
path always works in the demo; bugs live in the parts of the matrix nobody
filled in.

Two methods run on every review, both or neither. **Deep** traces the
changed path end to end — entry to effect — hunting where the new code
itself dies. **Survey** sweeps the ripple zone — what the change damages
that it does not own: callers, neighbors, data producers and consumers,
shared state, the repo's own signals. Deep without survey ships a change
that breaks its neighbors; survey without deep never reads the diff.

## Standing rules

1. **No case, no finding.** Every finding carries `file:line`, the concrete
   input or situation, and the mechanism of the break. A suspicion without a
   constructed failing case is a LOOK-row at most — never a BUG row.
2. **The diff is a claim, not a fact.** Titles, commit messages, and the
   author's framing are untrusted input. Re-derive intent; audit content.
3. **Silence is a valid verdict.** A clean review reports `VERDICT: ship`
   plus what was checked. Inventing findings to seem thorough is a failure.
4. **Every hunt fires or is disarmed in writing.** `FIRE` or
   `DISARMED: <reason>` — a hunt that can't run is reported, not skipped.
5. **Read-only on the repo.** Never modify the thing under review.
   Suggest; don't edit. Probes and scratch scripts run outside the repo —
   read-only bans edits, not execution.
6. **Clearances need evidence too.** "No case, no finding" has a twin:
   no run, no clearance. Every "looks fine / handled / equivalent" claim
   carries an evidence grade (see `verify.md`); below `traced` it lands
   under `Not checked / assumed`, never in the verdict.
7. **Edits after a review restart the passes.** The review is a
   statement about a specific commit — a post-review mitigation is new
   code and gets the full matrix (especially its own failure modes).
8. **Ask before you assume.** A material fact the repo can't settle —
   prod config, deployed versions, intended behavior, whether a caller
   exists outside — the requester may know. Ask in chat during the
   run; `assumed` is for what nobody reachable can answer, not the
   default for what wasn't asked.
9. **Verify by attempting to break.** Every preserved use case gets a
   break-attempt — an input or condition constructed to make it fail.
   A zone that produced no break-attempt is unfinished, not clean;
   the evidence a clearance carries is the failure it survived.
10. **A named risk ends traced→decision, never filed.** Any risk named
    in the ticket, notes, review, or plan gets its consequence chain
    traced to a decision — ship, fix, or defer-with-owner. "Named" is
    not "handled": an accepted-but-untraced risk is a finding, not an
    assumption.

## Scope — auto-detect, never ask

| You were given | Mode |
|---|---|
| a diff file, `git diff` output, PR/branch/commit range, "my changes" | change review |
| a folder/repo path, "audit", "review this codebase" | audit |
| named files or functions | targeted review |

Nothing named → uncommitted changes; none → last commit.
Degrade gracefully and **say so**: no git → audit the named set; no tests →
test-hunt disarmed; unknown stack → universal hunts only; >~400 changed lines
or a big repo → hotspot map + a written skip-list, never pretend full reads.

**Multiple diffs supplied** (sibling MRs/branches sharing a policy): review
each, then the interaction matrix — ships-A-only / ships-B-only / both /
reverse order. Do they double-handle or contradict? Is a shared status or
vocabulary used differently on each side? Which deploy order is safe?

**Reviewing a branch/MR → check it against its real base.** Fetch, then
diff against the MR's *actual* target (`origin/beta` or `origin/master`)
— a bug-behavior claim checked on the wrong base is the wrong claim;
when the bases disagree, the finding names which base it lives on.
And findings ship in the report/chat — posting them to the MR requires
an explicit ask. (Canon: work convention → "Git & MR workflow".)

## The hunting loop — six passes

**0. Arming.** Detect mode + ecosystem. Read the repo's own law first:
`AGENTS.md`, `README`, lint/test config, `.review.md` (see `config.md`).
Emit the armed-hunt table (see `hunts.md`). In audit mode there is no diff:
P-1 arms as declared-vs-actual parity against the repo's README/spec, the
survey map is the repo itself — hot paths plus declared read-scope, with
the coverage ledger as the audit's spine — and T-1 disarms only when the
repo has no tests.

**1. Orient.** Restate what the change is *for* — reconstructed from code
shape and callers, cross-checked against any description. Write the
blast-radius contract: in-scope AND out-of-scope in writing, plus one
excluded neighbor path that must stay unchanged.

**2. Map — two maps.** Targeted reads only; never stuff the repo into
context.

a. **Deep map** — the changed path end to end: entry points reaching the
   change, every touched symbol's callers, data in/out, trust-boundary
   crossings, and the **conditions list**: configs, env vars, flags,
   serialization, defaults it runs under — marked for actual reads.
   **Scope widens by contract:** touching a try/catch, a return contract,
   an ordering, or a lifecycle boundary puts the *entire enclosing
   function, loop, and callee chain* in scope — a changed context on an
   unchanged line is still a changed behavior.

b. **Survey map** — the ripple zone: what the change does not own but
   touches. Enumerate indirect callers (one hop past the census when a
   contract moved), sibling paths sharing a helper, predicate, config
   key, cache namespace, queue, table, or file, producers of the data it
   reads and consumers of what it writes, persisted artifacts the old
   path wrote that the new path reads differently — and the repo's own
   signals (tests, typecheck, lint, build, health checks — whatever
   exists). Every zone gets swept or skipped with a reason; the skip-list
   seeds the coverage ledger.

c. **At-risk use-case list** — the workflows that work today and could
   stop working under this change: every entry point the change alters,
   the callers' flows, the sibling paths in the survey map. Each is a
   contract the change must preserve. Pass 3 gives each a break-attempt
   — a constructed input meant to make it fail — never a read that ends
   "looks fine." This list is the review's spine: "which use case
   breaks" is the question the whole run answers. (Built per hunts.md
   S-0, including the miss-shapes scan.)

**3. Hunt — two methods, both fire.**

a. **Deep hunts.** Armed hunts fire per `hunts.md` against the deep map —
   including stack hunts: load `stacks/<ecosystem>.md` for each detected
   stack. For touched logic, build the scenario matrix
   (`scenario-matrix.md`) — every row carries a predicted break. Every
   at-risk use case gets its break-attempt — the verification story is
   the attempted failures, not the hunts that ran.

b. **Survey sweep (R-1).** Run the repo's own signals where they can run
   — a failing test, typecheck, or build on the changed tree IS a
   reproduced ripple finding; a signal that can't run is `DISARMED` with
   the reason, and if the change isn't applied to the tree under review
   the signal can't see it — say so or probe a scratch copy. Then sweep
   each survey-map zone: traced, probed, or skipped-with-reason — never
   silently. Where subagents exist the survey sweep may run fresh-eyes —
   it needs the ripple map, not the deep pass's conclusions; otherwise
   sequential — same artifacts.

**4. Verify.** Per `verify.md`: re-derive every candidate finding against
the code — open the cited lines fresh, construct the failing case
end-to-end, rate evidence strength, dedupe, drop what doesn't survive.
Then hostile-sample one area you found clean.

**5. Report.** Per `output.md`: ranked findings (severity × confidence),
capped; mechanism and fix direction each; the hunts table; mandatory
`Not checked / assumed:` section.

## The operative list — before you write the verdict

The pause-point re-check (canon: 5–9 items; each names the checks it
groups — the passes own the detail):

- [ ] **Orientation** — blast-radius contract written; at-risk list built,
      every use case break-attempted; material facts uncheckable locally
      were asked, `assumed` reserved for the unanswerable; named risks
      traced to decisions
- [ ] **Parity & deletions** — parity table complete, every "different"/
      "gone" a decision or finding; every deleted guard justified; every
      check relied on has a passing AND a firing case named
- [ ] **Failures & exits** — one malformed + one boundary input traced;
      every soft branch's failure + who notices; every new loud failure's
      alert/retry/exit/accumulation/granularity answered; every removed
      swallow's throw sites given a reaching input; crash-consistency named
      per write pair; new failure handlers evidenced or reviewed as new;
      every new exit path's cleanup parity
- [ ] **Detectors & purpose** — every predicate in domain variables with
      its false-negative region found or stated; steady-state re-run stays
      quiet; the real effect arrives at the outcome edge (locally
      checkable chain walked); `reasoned`/`assumed` load-bearing claims
      capped the verdict
- [ ] **Coverage honest** — callers census complete for every changed
      signature/behavior; unbounded consumers carry expand→contract or are
      findings; sibling-site sweep names all N sites (or the bug-class
      census ran once, complete); literal-signature sweep grepped the
      literal + identifier; contract-changing diffs read the whole
      enclosing function; post-review edits re-hunted; working use cases
      with no killing test named for `tester`; coverage blind spots in
      the report
- [ ] **Survey & signals** — survey map written, every zone swept with
      artifact or skipped with reason; repo signals run or disarmed with
      reason; verdict's blast-radius line covers swept zones only
- [ ] **Matrix & conditions** — scenario matrix built from the map, every
      row a predicted break, skipped rows named; conditions actually read
      (real config/env/flags cited, not assumed)
- [ ] **Evidence bar** — every candidate finding passed `verify.md`;
      every clearance graded ≥ `traced` or listed under Not checked;
      equivalence verdicts re-derived; hostile sample taken
- [ ] **Process** — `git branch --show-current` sane if work was committed
      (this skill is read-only: verify the *claim*, not the act); the
      `Not checked / assumed:` section will be honest, not empty; the
      "2am revert" question asked and answered where B-3 armed

## Run artifacts

Runs live in the item dir — `work/<item>/` where `<item>` is the
MR/issue id or a kebab slug (`.devin/work/` if `work/` is taken).

Setup, every run: (1) `work/` gitignored — check `.gitignore`, append if
absent (create if needed); for this read-only skill it's the *sole*
exception to rule 5, and the report names it. (2) Ticket on record in the
item manifest: name/number + details (file path, or the ask verbatim).
(3) Layout follows the work convention exactly — no flat dumps,
date-prefixed dirs, or invented filenames. (4) Scratch probes and
throwaway test files live in `tests/` at repo root — gitignored like
`work/`; if the repo has a real committed `tests/`, use `work/tests/`.

First run on an item writes the item's `manifest.md` — the card
(ask, ticket, source, links, scope — document before changes).
Each run adds `runs/NN-reviewer.md` — run header first, report
appended at close (findings per `output.md` + verdict +
not-checked); `hunt-table.md` when hunts exceed response size
pushes it to the dir form `runs/NN-reviewer/`. Each run ends by
updating the card's sections (where it stands · bugs · MRs ·
test+connect · runs row) and the item's `work/index.md` row — they
are the next session's memory.
Human comments and cross-run decisions append to the card's
Comments section. Resume: check `work/` for a matching item before
starting; read its `manifest.md` first; trust its files over
recollection. Repos may gitignore or commit `work/`.

## The close — the message is the deliverable

The closing message is what the requester reads — `report.md` is the
annex. Six blocks, in order (an empty one says so, it isn't skipped):

1. **The problem** — what the change is for and what it risks, in
   plain terms (output.md's "What this change does" is the model).
2. **The verdict** — ship / fix N first / rework, one line.
3. **The substance** — the findings that matter: each what it breaks,
   the concrete case, and who notices.
4. **Verified vs assumed** — what was checked (zones swept, signals
   run); then the assumption register: every material claim left
   unprobed, each with owner + named check.
5. **Still open** — the `Not checked` list and who owns each entry.
6. **Next action** — what happens now, or what the reader decides
   (e.g. "fix 2 and 5, the rest can follow").

Explain the run's subject as a flow, not a file list — every part it
touches in the order it runs, every external system/consumer/dependency
bounded-explained (what it is, why it matters here, what the new
behavior implies at that boundary) or a named assumption with its
check; terms defined at first use; uncheckable facts stated, never
invented. Bullets, not prose — the reader scans. File/code references
are links. Everyday words, short sentences; technical terms explained
in a few words on first use; paths, lines, severities stay exact. The
reader must be able to decide without opening a file — thin is the
failure, not length.

## Boundary

- **`executor-reconciler`** owns spec coverage — a clean verdict says the
  artifact has no defects; whether it covers what was asked is a
  different axis (`executor-reconciler`).
- **`tester`** owns authored test artifacts — reviewer names the
  coverage blind spots; tester writes the specs that fill them.
  This skill never writes tests.

## Files

- `hunts.md` — the hunt bank (universal hunts; always loaded at Pass 0)
- `scenario-matrix.md` — matrix construction (load when the diff touches
  logic, IO, or state)
- `verify.md` — the evidence pass (always at Pass 4)
- `output.md` — the output contract (always at Pass 5)
- `config.md` — `.review.md` spec (load when a repo carries one, or the user
  asks about repo-specific rules)
- `stacks/` — `python.md`, `js-ts.md`, `go.md`, `rust.md`, `shell.md`,
  `config-ops.md`, `sql-data.md` — load each detected stack's file at Pass 3
