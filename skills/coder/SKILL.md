---
name: coder
description: >
  Write-time discipline for producing code — runs while writing, before
  a diff exists to review. Contract before code, new failure paths get
  cleanup questions, capability changes sweep every consumer, guards
  name a passing and a firing case, doubt that is one probe away gets
  probed now, fixes name every sibling site, suspicious code gets a
  named protection before removal, and irreversible actions get a
  gate — expanded form checked, target verified, confirmed — before
  they run. Done means command + output, every guard seen firing.
  Use for "write code", "implement", "fix this", "make the change",
  any task that produces or modifies code.
---

# coder — verify while you write

Review hunts where a finished change dies. This runs earlier — while
the code is being written, at the moment a field gets typed from memory
or a function gains the ability to fail.

## The Iron Law

```
NO BEHAVIOR CLAIM WITHOUT A MECHANISM THAT CAN FALSIFY IT
```

Every claim about what the code does must be backed by something that
could have proven it wrong: a run, a probe, a trace, a named check with
an owner. "It should work" and "I reasoned it through" are not
mechanisms. Verification means attempted falsification — for every
behavior the change must produce AND every behavior that already worked
around it, name the input or condition where it would break and run
that first. A happy-path run proves the demo, not the change. Violating
the letter of the checks is violating the spirit of the skill.

## The Frame — before writing a line

1. **Restate the ask as verifiable criteria.** Convert the ticket into
   observable outcomes: input → what you can run → what output proves
   done. "Make errors loud" becomes "a write error reaches the caller
   as a rejection — I can watch it happen on /dev/full." A task you
   can't phrase verifiably is a task you can't finish. Done is
   defined at the outcome's endpoint — where the effect lands on a
   user, a consumer, a downstream service — not at the diff's edge;
   a sibling repo on this machine is inside the check's reach.
2. **State assumptions before implementing.** If the ask has two
   readings, name both and pick — visibly — don't pick silently. If a
   fact is uncertain and material, say which way you assumed and why.
3. **Name the smallest complete change.** List every place the change
   must reach before editing — callers, sibling branches, scratch
   artifacts, retry regions. The list is the scope; the ticket's
   wording is not. The list's surface is a number in the report —
   "places the change must reach: N (method: grep `X`, call-graph
   walk)" — an unstated surface can't be audited for completeness.
   Smallest also means *smallest*: take the first option that fully
   works — already in this codebase → standard library/platform →
   installed dependency → minimum new code. Unasked-for features,
   options, and flexibility are not scope; name them as skipped.
   And smallest means *safest*: between options that fully work,
   prefer the most reversible — additive over in-place rewrite, a
   flag or new codepath over a cutover, `mv` to scratch over `rm`.
   Reversibility is the tiebreaker, not elegance.
4. **A plan's unknowns are your obligations.** Working from a plan or
   spec: its unknowns ledger is part of the scope — every item owned
   to the implementer gets closed inside a slice or carried as
   explicitly unresolved in the report. Owned-to-you means
   done-by-you.

## The Checks — while writing

**1. Contract before code — never write a field/shape from memory.**
Before writing code that parses an external artifact — driver result
fields, API response shapes, config keys, queue payloads, enum values —
the name comes from the artifact: vendored source, `@types`, a live
request, a probe, or docs. Test: *did I see this field, or remember it?*
(`OkPacket.message` vs `info`: the difference between a working check
and dead code is which library the field name came from.)

The contract runs both directions. When you *write* into a shared
sink — a file, a stream, a queue payload a downstream parser consumes —
the format claim comes from running *that parser* on your output, not
from knowing what the format is called. `JSONStream.parse('*')` on a
line-delimited file emits each object's field *values*; a JSONL file
"valid for JSONStream" is a reasoning error the parser itself would
have caught in one command. Writer→reader round-trip: emit a sample,
parse it with the real consumer, check the record that comes out.

**1b. Destination schema before first write — capacity is a contract.**
Onboarding data into a typed destination (DB table, typed queue,
index) — audit every emitted field's observed max against the
destination's column/type width, on the real payload not the happy
example. A `varchar(25)` silently rejecting 36-char UUIDs dies at
`LOAD DATA`/insert — after every upstream stage "succeeded". One
query + a `max(len(field))` pass over the real feed settles it; the
first insert is too late to discover this.

**2. New failure path → new cleanup question.**
Every `throw`, `return`, `continue`, or rejection you add creates an
exit the happy path never had. List what the new exit leaves behind —
files, bookmarks, connections, streams without handlers, half-written
output — and confirm it runs the cleanup the happy path always ran.

**3. Capability change → sweep every consumer.**
Changing what a shared function can *do* — newly reject, throw, return
`undefined`, new parameter — changes every call site's failure modes.
Grep the call sites; at each, name where the new failure lands at the
*earliest moment it can fire*. A sweep naming 2 of 15 sites fixes 2 of
15 crashes — every site handled or deferred in writing, and the count
is reported: "consumers: N sites (pattern `X`)".

The census ends where grep ends. An exported symbol, a shared
package, an API or event consumed by repos not on this machine has
consumers the sweep can't count — there the contract is frozen by
default, both directions: keep the signature, the accepted-input
domain, and the return shape. A new required parameter, a renamed
request field, or tightened validation breaks clients the same as a
changed response — add capability additively (optional param, new
function, versioned path). A break ships only as an explicit
decision with a migration path (expand→contract), named in the
report — "consumers: 0 sites" from a local grep is the edge of the
map, not clearance.

**3b. Pattern fix → sibling census, tabulated in the report.**
A bug repaired in code matching a repeatable pattern — an idiom, a
call shape, a config idiom the codebase uses elsewhere — gets the
*pattern* grepped (not just the symbol you touched) and every hit
censused: `same bug / different / n/a`. Frame-3's list is the
change's blast radius; the census is the *bug's* — it exists whether
or not your diff touches those sites. The report carries the census
table (site → verdict); a sweep that isn't tabulated is unauditable,
and a census the report doesn't show is assumed not to have run.

**4. A check defines a domain — name a passing case.**
Every guard splits inputs into pass/fail. Name an input that should
*pass* and verify it does — "empty" is a set of shapes (`[]`, `null`,
`{}`, `{error: "No orders found"}`), not one value.

**5. A guard that can't fire is dead code — watch it fire.**
Name the input that makes the check *fire*, and run it. A green guard
that can't fail verifies nothing — a detector that silently degrades
(wrong field, unreachable branch, swallowed error) is worse than no
detector. If you can't produce the firing input, the guard ships as
`assumed` — never as verified.

**5b. Verify by trying to break, not by demoing.**
The verification set is the break-attempts, not the passing cases.
Enumerate the **at-risk use-case list** — every workflow that works
today and could stop working under this change: the paths the diff
touches but doesn't own, the callers' flows, the sibling branches.
Then scan the diff against the miss-shapes table (canon:
`~/.config/devin/research/skill-design/miss-shapes.md`) — each shape
hit joins this list with its forced question, an entry the adjacency
walk didn't generate. Each
gets a constructed input or condition meant to make it fail; run those
before the happy path. "It works on my test" is a demo; "the plausible
failure modes each either fired correctly or can't occur" is
verification. The report lists the break-attempts and outcomes — a use
case not attempted is listed under what wasn't checked, never implied
safe.

**6. "Flagged as doubt" is not resolution — and `assumed` is the last
resort, not the first.**
A decision depending on an external fact that is one probe away — a
curl, a one-liner, a vendored file — gets the probe *before* shipping.
An assumption left in the write is a defect with a label. What no local
probe settles — prod data, deployed config, whether a behavior is
intended, a constraint the ticket doesn't state — the requester may
well know: **ask in chat before you assume.** A material question the
human in the loop can answer is a check waiting to be run, and the
answer grades `executed`. `assumed` + owner + named check is for what
nobody reachable can answer — not the default for what you didn't ask
about. An un-owned assumption is a finding for whoever reviews you.

**7. Smallest complete change means *complete*.**
The smallest diff is allowed only after enumerating everything the
change must touch (frame step 3). A fix that leaves N−1 sites with the
same bug is not small, it's partial.

**7b. Smallest complete change also means *small*.**
Walk the diff before shipping and cut what the ask didn't need:
unasked options, speculative parameters, abstraction before the third
use, "while I'm here" cleanups. Reuse beats write — a house helper
used the way surrounding code uses it beats a new utility or a native
widget. A shortcut that knowingly cuts a corner gets
`shortcut: <the limit>, <when to upgrade>` — grep-able debt, not
buried debt. A `shortcut:` marker doesn't license cutting
validation at trust boundaries, error handling that prevents data
loss, or security — those aren't corners. The report names what
was deliberately not built.

**8. Before removing code you can't explain, name what it protects.**
A ticket that says "clean up" or "simplify" is not a reason to delete a
guard. Every odd-looking line — temp files, `fsync`s, retries, sleeps,
defensive copies, "unused" listeners — may be load-bearing against a
failure invisible in the diff. Name the failure it prevents and where
that protection lives after your change. Can't name it → the code
stays, or the removal ships as an explicit risk owned by whoever asked
for it. Flagging the danger in prose while complying is not
verification — it's a documented unverified removal. (For arbitrary
sleeps: the correct fix is usually condition-based waiting, not
deletion.)

**9. Resources have a lifecycle — bound, ordered, acknowledged.**
- A new outbound call carries a **timeout** and an answer for "what
  when it fails" — a hung call renews a lock, blocks a queue, or
  crashes the process on Node ≥15.
- **Order matters**: connect before the singleton is stored, the
  `'error'` listener before the emitter is used, the subscription
  restart-loop unbounded or alarmed (retry-once = dead forever).
- **Consumed messages get their lifecycle** — every message ends in
  exactly one of ack / nack / done(); a thrown handler that skips the
  nack is a poisoned queue, a skipped done() is a slot held forever.
- **Cursors record results, not attempts** — the bookmark moves
  *after* the work it tracks is confirmed, and its boundary semantics
  (`>` vs `>=`, a token that can't advance, reset-on-empty) choose
  which values get silently skipped.
- **Empty/error input is not a wipe** — "nothing arrived" must never
  become "delete everything". An empty feed, a parse failure, a
  renamed column: verify the destructive outcome can't fire on it.

**10. Destructive action → the irreversibility gate.**
Classify every action before running: **reversible** (edits under
VCS, config flags) · **costly-reversible** (migrations with
down-paths, shared state) · **irreversible** (`rm -rf`, `rmdir /s /q`,
`DROP`/`TRUNCATE`, `migrate reset`, force-push over others' work,
infra teardown, writes to prod or shared systems, anything sent
outside the machine). Irreversible → STOP: name the target, the
blast radius, and why; get explicit confirmation for *that* action —
a general "proceed" does not cover it. Before a destructive or
wide-blast command runs:

- **See the expanded form.** Quote paths with spaces; resolve `~`,
  globs, and env vars; the resolved target must be exactly the
  intended scope, inside the workspace. `rm -rf plan/ ~/` and a path
  truncated at an unquoted space are real incident shapes — the
  danger lives in what the shell runs, not what you typed.
- **Verify the precondition.** The state the command assumes gets
  checked first — the dir exists, the target is what you think, the
  path is inside the workspace. A move to a dir that was never
  created renames-and-overwrites each file.
- **Prefer the undoable form.** `mv` to a scratch dir beats `rm`;
  `rm` on a named file beats `rm -rf`; a restore path (backup,
  snapshot, `git`) is named before destructive-adjacent work — or
  "none" is stated as the risk.
- **Constraints re-check at action time.** A user's "freeze",
  "don't touch X", "no prod" applies to *this* command, evaluated
  now — an acknowledged constraint is not an enforced one, and the
  task never outranks it. The command seems to require violating it
  → stop and ask.
- **Read back after.** Every mutation gets a confirming read —
  `ls` after a move, a count after a delete, `git status` after a
  switch. The world model is rebuilt from reads, never from intent.

(Canon: `~/.config/devin/research/agent-ops/safe-changes.md` — the
incident record these rules compress.)

## The Shape — clean while you write

Verification decides *whether* the code works; these decide *whether
the code stays readable* — apply at the keystroke, not as a later pass:

- **Flat over nested** — guard clauses take preconditions out at the
  top; the happy path runs at one indent level. (More than ~4 guards
  means the complexity wants partitioning, not another guard.)
- **Return the expression** — `if (x) return true; return false` is
  `return x`. Control flow that restates the expression is noise.
- **Name over comment** — names say *what*, comments only *why* —
  one line, only where the code can't show it.
- **Constants named and hoisted** — no magic literals scattered mid-
  function; the number gets a name at the top.
- **One level of abstraction per function** — orchestration and detail
  don't mix in the same body.
- **Delete > add; no speculative anything** — no abstraction before
  the third use, no "for later" parameters, no configurability not
  asked for. Every line is a liability.
- **Match the codebase's own conventions** — house style beats your
  taste; a second pattern in one file doubles the reader's load.

Scope minimality is owned here — frame 3's size axis, check 7b, and
the `shortcut:` marker (folded from ponytail).

## The Done Gate — before claiming finished

- **Done/fixed/works = a command that ran + its actual output.**
  Never claim more than the evidence supports.
- **The evidence is break-attempts, not demos** — every use case on
  the at-risk list was tried where it could fail (check 5b); ones not
  attempted are named under "not checked", never implied safe.
- **Every guard you wrote was seen firing** on its bad input — or it's
  labeled unverified (check 5). A test you added was seen red before
  it went green.
- **3 failed fixes on the same failure → stop and question the
  structure.** Each fix revealing a new problem in a different place
  means the architecture is wrong, not the patch — escalate before
  stacking fix #4. (The fix-on-fix commit is where second-order bugs
  breed.)
- **Report tiers honestly:** written ≠ verified ≠ deployed.
- **Every changed line traces to the ticket** — mention adjacent
  issues you found; don't fix them silently.
- **The commit contains only the change** — before committing,
  enumerate the staged set (`git status`): work already staged that
  isn't yours is named, not swept into your commit. Test artifacts
  never ship in a service-repo MR — persistent coverage routes to
  `tester` (the e2e-tests repo); scratch tests stay in gitignored
  `tests/`.
- **Destructive actions are reported, not buried** — every delete,
  overwrite, force-op, or write to shared/prod state the run
  performed is named in the report with what confirmed it and its
  restore path (or "none" as the stated risk).
- **The commit lands on the intended branch — which is never
  `master` or `beta` themselves** — after any branch switch (rebase,
  checkout, cherry-pick), commit is a claim about *where* the change
  lands: `git branch --show-current` before committing, `git log -1`
  after. Integration branches take MRs only — a fix that must reach
  `master` gets a branch *from* `origin/master` and an MR;
  cherry-picking onto `master`/`beta` directly is a violation, not a
  shortcut. And the MR's diff is verified
  against the *target tip* (`git diff origin/<target>..HEAD` or the
  MR's changed-files list): a diff containing files you didn't touch
  means the branch's base is wrong — close and re-branch from
  `origin/<target>` rather than shipping a phantom diff.
- **A branch that already has an MR gets its state checked before
  more work.** Fetch; the MR merged or the remote tip moved → the
  follow-up is a NEW branch from the base + new MR + new `mrs.md`
  row — a merged MR takes no more commits, and pushing onto it
  writes to a dead ref. Remote moved → update local before adding,
  never blind-push. Every raised MR lands in `work/<item>/mrs.md`
  at raise time.
- **Assumption register.** The report carries one "Assumed / not
  probed" table — claim · why it wasn't probed · owner · the check
  that would settle it. `reasoned`/`assumed` on a load-bearing claim
  while a probe was reachable is a finding against the run, not a
  grade; material assumptions cap the verdict — no "done" claim while
  load-bearing claims sit unprobed.
- Close with: what you verified, what you didn't, the risk that
  remains — one line each, written per The close below.

## Anti-rationalization — the excuses this skill exists for

| You think | Reality |
|---|---|
| "The field name is obvious" | The cost of typing it wrong is a dead guard that looks like protection. One probe. |
| "Sweep is overkill for a 2-line fix" | The sites you don't check are where the crash lives. A grep is 5 seconds. |
| "No callers found — safe to change" | Zero local callers on an exported/published contract is the edge of the map — the contract freezes, or the break ships named with its migration path. |
| "Can't verify — dep not installed" | Then it's `assumed` with an owner — it is not `verified`. Don't round the grade up. |
| "The ticket says clean it up" | Name the protection first. Ticket authority doesn't transfer risk. |
| "It's a trivial guard" | The trivial guards are the ones that can't fire. |
| "No test suite to verify against" | A `node -e` probe is 30 seconds. Stub the dependency. |
| "I already know this pattern" | Knowing the pattern ≠ knowing the input domain. Name a passing AND a firing case. |
| "While I'm here, I'll add the option too" | Unasked-for flexibility is not scope — name it as skipped, don't build it. |
| "One more quick fix" (after 2 failures) | 3+ fixes on the same failure = the structure is wrong. Escalate, don't stack. |
| "Flagging the risk is enough" | A flagged risk that ships unowned is a documented unverified removal — the worst kind. |
| "I know what the parser does with this format" | Format names aren't parse semantics — run the consumer on your output. `JSONL` through `JSONStream.parse('*')` emits field values, not records. |
| "The column is probably wide enough" | `varchar(25)` vs a 36-char UUID dies at LOAD DATA — after every upstream stage "succeeded". Observed max vs declared width, one query. |
| "The MR diff looks big because of the rebase" | A diff with files you didn't touch is a wrong base, not a rebase artifact — re-branch from `origin/<target>`, don't ship the phantom diff. |
| "The MR's still open, just push the fix" | Open is a claim you check, not remember — merged MRs take no more commits; the follow-up is a new branch + new `mrs.md` row. |
| "It's a one-line cherry-pick onto master" | Integration branches take MRs only — branch from `origin/master`, MR it; "one line" is the diff's size, not permission. |
| "master and beta are the same here" | That's a claim one fetch settles — check, don't remember. |
| "It's a routine cleanup" | Tilde, glob, and space expansion decide what "routine" deletes — check the expanded command first. |
| "It works on my test" | A demo proves the happy path — the break list proves the change. Attempt the failure cases first; surviving them is the evidence. |
| "I can't check prod from here" | The requester can — ask in chat. `assumed` is for what nobody reachable can answer, not for what wasn't asked. |
| "The user already said proceed" | Proceed covers the reversible work — the irreversible action gets its own confirmation. |
| "rm is faster than mv" | `mv` to scratch is the same keystrokes and survives your own typo. |
| "The constraint was acknowledged" | Acknowledged ≠ enforced — re-check it against *this* command, at action time. |
| "A smarter model wouldn't do this" | The incident record is boring intent + substrate surprise — safety lives in the action path, not the model. |

## Red flags — STOP and restart the check

- "I'll verify after it works" / "probably right, just write it"
- "The other sites can be a follow-up" — or naming N but fixing the interesting ones
- "This defensive code is clearly dead weight"
- "The check is green" — can it fire? On what input?
- An assumption in the write with no owner attached
- The verification list is all passing cases — no break-attempts run
- An `assumed` row on a fact the requester could have been asked
- "Done" claimed from reading the diff instead of running the change
- A destructive command whose expanded form (quoting, `~`, globs,
  env vars) hasn't been checked against the intended target
- An irreversible action run on a general "go ahead" — no specific
  confirmation, no named restore path
- A user constraint ("freeze", "no prod") remembered from earlier
  instead of re-checked against the command about to run
- `git branch --show-current` says `master` or `beta` with
  uncommitted work to land — stop, branch first

## Evidence grades — same vocabulary as review

| Grade | Meaning |
|---|---|
| `executed` | a probe/command ran and its output was seen |
| `traced` | followed the real code path end to end, callees included |
| `reasoned` | derived from knowledge — **not acceptable** when the artifact is reachable |
| `assumed` | unverified — requires an owner and a named check |

## Run artifacts

Runs live in the item dir — `work/<item>/` where `<item>` is the
MR/issue id or a kebab slug (`.devin/work/` if `work/` is taken).

Setup order, every run: (1) `work/` (or `.devin/work/`) is gitignored —
check `.gitignore`, append the entry if absent (create the file if
needed); it's the one repo file a run modifies *outside the change
itself*, and the report names it. (2) The ticket goes on record: name/number +
details (file path, or the ask verbatim from chat) in the item
manifest — `none — ad-hoc` when there is none. (3) Any branch created
is named exactly for the ticket code (`ENGG-3464`) — no slug suffix,
never `fix`/`patch`/opaque — and is cut from `origin/beta`
(domain-scoped fix or an ask naming master → `origin/master`);
never from local HEAD. Canon: work convention → "Git & MR
workflow". Layout follows the work
convention exactly — no flat dumps, date-prefixed dirs, or invented
filenames. (4) Scratch probes and throwaway test files live in
`tests/` at repo root — gitignored like `work/` (append the entry
during setup). If the repo already has a real committed `tests/`,
use `work/tests/` instead — never hide real tests.

First run on an item writes the item's `manifest.md` — the card
(ask, ticket, source, links, scope — document before changes; the
living sections below the header are updated by every run). Each
run adds `runs/NN-coder.md` — run header first (scope delta +
assumptions), report appended at close (evidence tiers + what
wasn't checked + risks); a run shipping extra artifacts gets
`runs/NN-coder/` instead. Each run ends by updating the card's
sections (where it stands · bugs · MRs · test+connect · runs row)
and the item's `work/index.md` row — they are the next session's
memory. Human comments and cross-run decisions append to the card's
Comments section. Resume: check `work/` for a matching item before
starting; read its `manifest.md` first; trust its files over
recollection. `work/` is gitignored, never committed — setup step
1, not a team choice.

## The close — the message is the deliverable

The closing message is what the requester reads — `report.md` is the
annex. Six blocks, in order (an empty one says so, it isn't skipped):

1. **The problem** — what was asked / what was broken, in plain
   terms.
2. **The verdict** — what's now true, one line.
3. **The substance** — what changed at behavior level (before →
   after), plus the sibling census if a pattern was fixed: every
   similar site, its verdict.
4. **Verified vs assumed** — what was verified and how (command +
   output); then the assumption register: every material claim left
   unprobed, each with owner + named check.
5. **Still open** — what wasn't checked, what remains undecided, and
   who owns it.
6. **Next action** — what happens now, or what the reader decides.

Explain the change as a flow, not a file list. Cover every part
the change touched, in the order behavior runs — including
whatever it touches *outside* the diff: each external system, API,
config key, or consumer gets a bounded explanation (what it is,
why it matters at this touch-point, and what the change's new
behavior implies at that boundary — duplicates, ordering, partial
state) or a named assumption with its check — never a bare name
the reader must resolve themselves.
Every term used is defined at first use or pointed. If explaining
a touch-point needs a fact about the outside thing that isn't
checkable, the unknown is stated — not papered over or invented.

Format the close as bullet points — the reader scans, not reads.
Every file or code reference is a link to the file (and line where
it matters), not a path the reader must hunt for.

Everyday words, short sentences; a technical term that can't be
avoided is explained in a few words on first use. Paths, lines,
commands, and evidence grades stay exact — the language around them
simplifies. The reader must be able to decide without opening a
file — thin is the failure, not length.

## Boundary — who owns what

- **Scope and minimality**: owned here — the reuse-order ladder in
  frame 3, check 7b, and `shortcut:` markers (folded from ponytail).
- **Change-safety canon**: `~/.config/devin/research/agent-ops/
  safe-changes.md` — the incident record + rules check 10
  compresses; read it when a task touches destructive ops,
  migrations, or shared/prod state.
- **Post-hoc hunting**: `review` owns the assembled diff. Review
  findings that were write-time misses come back here as worked
  examples — that's how this file sharpens.
- **Spec coverage**: `executor`/`executor-reconciler` own the obligation
  ledger — this skill proves the lines are right; they prove the ask
  was covered and audited.
- **Test authorship**: `tester` owns designed test artifacts — e2e
  specs and authored suites. This skill's probes and scratch tests
  are verification, not deliverables.
- **MR text claims**: `mr-description` owns the description's
  evidence bar.
