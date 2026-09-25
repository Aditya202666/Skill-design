# output.md — the output contract (Pass 5)

A review's job is to be acted on. Noise is not thoroughness — a review
that's one-third waste gets ignored even when it caught the real bug.
Every output obeys this contract.

## Structure

```
What this change does: <2–3 sentences, plain English>

## Findings

N. <Title> (`path:line`) — SEVERITY · confidence
   What:   one sentence — what this is.
   Break:  the concrete input/situation → the wrong result → the mechanism.
   Evidence: the read that proves it (the lines, the trace).
   Fix:    smallest change that works (deletion beats addition).
   Notices: who finds out and how — mandatory on silence/risk findings.

## Verdict
<ship / fix N, M first> — plus:
Top unchecked assumptions: <the 1-3 highest-risk reasoned/assumed
clearances — never empty when any exist>
Hunts: fired <list> · disarmed <list with reasons> · waived <list>
Not checked / assumed: <honest scope limits — never empty; each entry
carries an owner and a named check — an un-owned assumption is a finding>
Lean: −<N> lines / <what> (only when a real deletion is proposed)

## Claim ledger (when any claim was graded below `traced`)
| claim | where | grade | check or owner |
```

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
"bug". Findings are numbered across all groups so the user can say
"fix 2 and 5".

## Confidence

`evidence` (mechanism demonstrated) · `strong` (one named assumption) ·
`speculative` (LOOK only). The confidence tag is mandatory — a severity
without confidence is an alarm without a smoke source.

Clearances carry grades too (`verify.md`): `executed` / `traced` /
`reasoned` / `assumed`. A "fine" statement below `traced` belongs under
`Not checked / assumed`, never in the verdict line — and the report's
first lines name the highest-risk unchecked clearances. "Compiles" and
"typechecks" are evidence of syntax, not behavior; they can't appear as
a reason for a clearance.

## Caps

LOOK ≤3 · MEDIUM ≤5 · HIGH/BLOCKER uncapped (they're real or they're not
findings). If more exist: "held back N smaller findings" — say how many.
A clean change: `Looks good. Checked: <what you actually checked>.` — and
nothing else. No laundry list to seem busy.

## Proportionality

Artifacts scale with the change, not with the template. A one-line diff
gets one-line parity and matrix entries — the tables exist to serve the
findings, never the reverse. When the whole change fits on one screen,
the report should too.

Every artifact row must carry content or be cut. A hunt/matrix line that
says only "fired" or names the artifact is bookkeeping noise — the reader
either sees the parity row and its verdict, or the row doesn't exist.

## Style

- Very plain English. Short sentences. The reader may never have seen this
  code — explain a term the first time you use it.
- No "consider", no "you might want to", no style taste, no vague worries.
- Fix direction is the smallest change that works — prefer deletion; never
  add layers the problem doesn't need.
- Where severity is arguable: the concrete case decides, not the adjective.

## Audit mode additions

For repo audits: `What this repo does:` + assumed load first; findings
grouped the same way; `Not checked:` names which parts weren't read.
