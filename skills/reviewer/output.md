# output.md — the output contract (Pass 5)

A review's job is to be acted on. Noise is not thoroughness — a review
that's one-third waste gets ignored even when it caught the real bug.
The report is BLUF-ordered: the reader can stop after any layer and
still hold the most important thing.

## Structure

```
VERDICT: <ship | fix N, M first | rework> — one line, the decision first

What this change does: <2–3 sentences, plain English>
Top unchecked assumptions: <the 1–3 highest-risk reasoned/assumed
clearances — omit when none exist>
Assumed / not probed: | claim | why unprobed | owner | check that
settles it | — the full register, never only the top risks; empty
means "nothing material left unprobed" — say so
Clean hands: no repo files modified outside work/ + the .gitignore
entry — verified (`git status`), not asserted; gitignore noted as
"added `work/`" or "already covered"

## Findings index
| # | severity | file:line | what it is | effort |

## Findings — ordered BLOCKER → HIGH → MEDIUM → LOOK

N. <Title> (`path:line`) — SEVERITY · confidence · effort
   What:   one sentence — what this is.
   Break:  the concrete input/situation → the wrong result → the mechanism.
   Evidence: the read that proves it (the lines, the trace).
   Fix:    smallest change that works (deletion beats addition).
   Notices: who finds out and how — mandatory on every finding;
            it's the line that tells the reader why it matters.

## Coverage
Hunts: fired <list> · disarmed <list with reasons> · waived <list>
Survey: <zones swept, each with its artifact> · skipped <zones +
reasons> · signals <run / disarmed>
Surface: callers censused <N> · zones <N> · claims extracted <N> —
the extraction's own size is a reported number, not implied
Not checked / assumed: <scope limits — never empty; each entry carries
an owner and a named check — an un-owned assumption is a finding>
Held back: <N smaller findings — when the caps apply>
Claim ledger: | claim | where | grade | check or owner |  (when any
claim graded below `traced`)
Solid: <verified-good pattern worth keeping — one line, omit when
nothing notable>
Lean: −<N> lines / <what> (only when a real deletion is proposed)

## Deploy day — only when B-3 / D-1 / D-2 fired
Rollback: <revertible? — destructive migrations, emitted side-
effects, new-only formats aren't; is the off-path actually tested;
does anyone but the author know the undo>
Watch: <the signal that says this needs the rollback — does it
exist in the change's telemetry; if nothing detects it, that IS
the finding>
Trigger: <the specific observable condition that means revert NOW
— measurable, not "if things look bad">
Expect: <the deploy-day surfacing note — suppressed failures going
loud, alert/retry bursts at scale — named so the on-call doesn't
misread the expected burst as a new regression>
```

## The finding filter — what earns a number

A numbered finding needs **all three**: a code location (`path:line`),
a concrete action that fixes it, and significance worth the reader's
individual attention. Anything missing one is a note under Coverage —
locatable but not actionable goes as a `Not checked` item; actionable
but trivial goes in `Held back`. Observations are not findings.

## Severity

- **BLOCKER** — data loss/corruption, security hole, unrecoverable state,
  or an outage-class break (wrong result for *every* normal use). Reserve
  it — a BLOCKER should be rare enough that naming one means something.
- **HIGH** — wrong result at the *expected* conditions: a normal input on
  a normal path, or a failure nobody will notice in time (silent).
- **MEDIUM** — wrong result needing an unusual input, environment, or
  scale; degraded-but-working; risky code with no test.
- **LOOK** — speculative/unverified; quarantined, clearly labeled, ≤3 total.

Calibrate on the condition, not the consequence. Ask: *what has to be true
for this to fire?* If the answer is "a normal user on a normal path," HIGH.
If it needs a rare input, environment, or timing, MEDIUM — no matter how
bad the outcome is when it lands. Severity answers "how likely and how
silent"; consequence answers "how bad" — the finding's text carries the
consequence, the tag carries the likelihood. A `LOOK` finding never says
"bug". Numbers are stable across the report so the user can say
"fix 2 and 5".

## Confidence + effort

- **Confidence** (mandatory): `evidence` (mechanism demonstrated) ·
  `strong` (one named assumption) · `speculative` (LOOK only). A
  severity without confidence is an alarm without a smoke source.
- **Effort**: `quick` (a guard line, a rename, a deleted line) ·
  `moderate` (a few lines, a restructured branch) · `heavy` (new
  machinery, cross-file work). It answers "what now" — quick wins into
  this change, heavy lifts flagged as follow-up candidates.

Clearances carry grades too (`verify.md`): `executed` / `traced` /
`reasoned` / `assumed`. A "fine" statement below `traced` belongs under
`Not checked / assumed`, never in the verdict line — and the report's
first lines name the highest-risk unchecked clearances. "Compiles" and
"typechecks" are evidence of syntax, not behavior; they can't appear as
a reason for a clearance. A `reasoned`/`assumed` on a material claim
while a probe was reachable is a finding, not a grade — and `ship`
doesn't ship while a load-bearing claim sits unprobed; it becomes
`fix: verify <claim> first`.

## Caps

LOOK ≤3 · MEDIUM ≤5 · HIGH/BLOCKER uncapped (they're real or they're not
findings). If more exist: `Held back: N smaller findings` — say how many.
A clean change: `VERDICT: ship — checked: <what you actually checked>.`
— and nothing else. No laundry list to seem busy.

## Proportionality

Artifacts scale with the change, not with the template. A one-line diff
gets a verdict, a one-line index row, and a one-line coverage block —
the layers exist to serve the decision, never the reverse. When the
whole change fits on one screen, the report should too.

Every artifact row must carry content or be cut. A hunt/matrix line that
says only "fired" or names the artifact is bookkeeping noise — the reader
either sees the parity row and its verdict, or the row doesn't exist.

## Style

Credibility comes from evidence, not vocabulary — simplify the syntax,
never the content (numbers, file names, grades stay exact).

- **One idea per sentence.** If a sentence needs two commas to breathe,
  split it.
- **Subject near its verb.** "The check fails when X" — not "The check,
  in situations where X occurs, fails."
- **Plain words for plain verbs.** shows · proves · means · drops ·
  keeps — not demonstrates · indicates · signifies · fails to emit.
- **Name the thing, not the category.** "the write callback" beats
  "the callback mechanism"; "line 42's `if`" beats "the conditional
  construct at line 42".
- **Explain a term once, then reuse it.** The reader may never have
  seen this code — the report reads for a non-team-member: effect
  before internals, jargon only when unavoidable and defined.
- No "consider", no "you might want to", no style taste, no vague worries.
- Fix direction is the smallest change that works — prefer deletion; never
  add layers the problem doesn't need.
- Where severity is arguable: the concrete case decides, not the adjective.

Before → after:

- Heavy: "The check only fires when lost rows exceed replaced rows —
  the blind region is precisely the high-replace incremental regime."
- Easy: "The check only fires when more rows are lost than replaced.
  On incremental syncs — where most rows get replaced — it can miss
  up to `r` lost rows per batch."

Both say the same thing; only the second is readable at 2am.

## Audit mode additions

For repo audits: `What this repo does:` + assumed load after the verdict;
findings grouped the same way; `Not checked:` names which parts weren't
read.
