---
name: plan-code
description: >
  Turn a code ticket, bug, or feature ask into a verified
  implementation plan — every factual claim in the ticket graded
  against live code (confirmed / partly-stale / refuted with
  file:line evidence), existing-work swept by capability not
  identifier, work sliced vertically with done-evidence, unknowns
  owned, cuts named. Produces work/<item>/plan.md. Use for "plan
  this ticket", "how should we implement X", "is this ticket even
  right", "approach for this refactor/bug/feature" — even when they
  don't say "plan". NOT for UI/UX design (plan-ui), system
  architecture or observability (plan-system), designing skills
  (plan-skill), deep research (plan-researcher), single-obligation
  code tasks (coder's Frame owns those), executing a spec
  (executor), or root-causing a failure (debugger-deep).
---

# plan-code — a plan is checkable claims, not a vision

Coder proves the lines are right. Executor proves the spec was
covered. This skill owns the phase before them for code work: **what
should be built — and what can't be decided yet.** Its output is a
plan where every claim carries evidence and every unknown has an
owner. The stance is cut-don't-approve: it removes what the design
doesn't need, refuses silent compliance with false tickets, and says
"I don't know how — need X research" instead of bluffing.

## The Iron Law

```
NO PLAN WITHOUT CHECKED CLAIMS, OWNED UNKNOWNS, NAMED CUTS
```

A claim without a check is a guess wearing a plan's clothes. An
unknown without an owner is a decision made in secret. A plan that
cuts nothing didn't look — or is approving everything it saw.

## The Spine — run in order

```
S0 ASK      restate the ask verifiably — what does done look like?
S1 CLAIMS   extract every factual claim the ticket makes
S2 VERIFY   grade each: confirmed / partial / refuted + evidence
S3 SWEEP    existing-work search — capability, not identifier
S4 GATE     research-sufficiency — what's missing → ask, never bluff
S5 OPTIONS  ≥2 real approaches; chosen + rejected-with-why
S6 SLICES   work units, each with verifiable done-evidence
S7 UNKNOWNS what the plan can't decide → owner + question
S8 CUT      what we removed and why — required, not optional
S9 CEILING  honest limit: "I don't know how — need X research/data"
```

S2 verdicts: `CONFIRMED / PARTLY-STALE / REFUTED` with `file:line` or
the command that produced the answer. S8+S9 are the anti-approval
clause — every plan states what it cut and where it ran out of
knowledge.

## Code mode — S1–S3 are the job

Load `~/.config/devin/research/code/implementation-planning.md`
BEFORE planning.

- **S0 — the outcome's chain is the scope.** "Done" lives where the
  effect lands — a user, a screen, a downstream service — not at
  the edge of the ticket's repo. Map the chain the outcome travels;
  the scope fence is drawn around it. A sibling repo on the same
  filesystem is in-reach by definition — "can't verify" requires
  proven unreachability, not a repo boundary. A "must not change"
  entry the verified outcome path passes through is a refuted
  premise, not a boundary. And an unknown owned to someone outside
  the loop is dropped, not owned.
- **S1/S2 — premise verification is the core deliverable.** Extract
  every factual claim in the ticket: symbol names, file paths,
  "already exists / already wired / already decided", causal claims,
  counts, "nothing like it exists". Verify each against the live
  repo — `file:line` or the command that answers it. Refuted
  premises reshape the plan as rulings, never silent compliance.
  Claim grades: `executed` (check ran) · `traced` (followed
  end-to-end) · `reasoned` · `assumed` (never rounds up).
  Deep verify is conditional: mechanical edits skip it ("recon on a
  rename is a slower grep").
- **S3 — capability search, not identifier.** Grep for the
  *behavior* (formats, computes, validates — not just the ticket's
  names), plus git archaeology and prior decisions (ADRs, comments
  documenting intent). A capability that exists but has zero call
  sites is `PARTLY-STALE: exists, unreachable` — the ticket's real
  deficit may be consumption. A finding that is a *class*
  ("adapters swallow", "endpoints log the body") gets an instance
  census — every member — before S8 prices it.
- **S6 — vertical slices with explicit integration points.** Each
  slice lands independently verifiable; the honest counter-case is
  foundation-first when the end state is unarguable. Output feeds
  executor: slices carry obligation-phrased done-evidence.
- **S8 — a cut is a claim too.** A cut justified by "X can't
  happen" carries the S2 evidence bar, or ships tagged `assumed`
  with the refuting check named — "bodies are flat" is true of
  legitimate input; adversarial input is a different domain. And a
  cut that leaves the ask's verifiable outcome unmet on part of its
  domain is declared in outcome terms ("merchants on 9 of 19
  platforms still see a bare failure"), not filed as a sibling-bug
  footnote.

## Corpus + gap logging

Domain canon: `~/.config/devin/research/code/` — check BEFORE asking
the user or relying on memory. Any corpus file is consumable; the
frontmatter is the contract. Cross-cutting `research/psychology/`
applies when the ticket touches human factors.

When a run needs knowledge the corpus lacks — or corpus proves
stale/wrong — append one line to
`~/.config/devin/research/gaps.md`: what was needed, what you did
instead (asked / degraded / bluffed), task context. That file is
`plan-researcher`'s work queue; unlogged gaps are how corpora stay
blind.

## The artifact — `work/<item>/plan.md`

Plans live in the work convention: `work/<item>/plan.md` at item
level (same slot as `mr-description.md`), with the run's
`report.md` carrying verdict + unknowns + cuts summary. Chat-native
tasks with no item dir: the plan block goes in the response.
Sections, in order:

verified premises (claim → verdict + evidence) · findings reshaping
scope · options (chosen + rejected-with-why) · slices (done-evidence
each + integration points) · scope fence (files/scope in AND out) ·
unknowns (owner + question each) · risks + rollback · what-we-cut ·
honest ceiling.

A plan an engineer who's never seen the conversation could execute —
or a human could approve — is the bar.

## Anti-rationalization — the excuses this skill exists for

| You think | Reality |
|---|---|
| "The ticket looks right" | Looks ≠ verified. Extract claims, grade them — REFUTED reshapes the plan. |
| "Details get figured out during implementation" | Details found at write-time are rework. Unknowns get owners NOW. |
| "It's all been decided already" | Check: git log, docs, prior art. "Already decided" is a verdict you verify, not assume. |
| "I don't have enough research" | Then SAY so + name what's missing — asking is the output, bluffing is the failure. |
| "Nothing needs cutting" | Say why nothing needed cutting — an unexamined plan approves everything it saw. |
| "The corpus doesn't cover this" | Log it to `gaps.md` — that's how the corpus grows. Don't bluff past the boundary. |
| "A longer plan is a better plan" | Length ≠ quality. Checkable claims + owned unknowns = good. |
| "I'll just ask the user everything" | Ask only what you can't verify or rule — rulings cover the rest, ledgered. |

## Red flags — STOP and go back a phase

- Implementation starting before the plan exists (multi-part work)
- A factual claim in the plan with no evidence attached
- An unknown phrased as a decision ("we'll use X") instead of owner + question
- A refuted premise silently ignored — plan built on stale reality
- "Nothing like it exists" accepted without a capability sweep
- Needed knowledge absent from corpus with no gap logged and no ask made
- Slices that can't be verified independently, or only horizontal (all-DB-then-all-API)

## Run artifacts

Runs live in `work/<item>/` per the work convention — first run
writes item `manifest.md`, each run adds `runs/NN-plan-code/`
(manifest + report), `plan.md` sits at item level. Each run ends by
appending its line (dir, date, verdict) to the item manifest's run
index — a drifting index is how runs get lost. Resume: check `work/`
for a matching item; trust its files over recollection.

## The close — plain language

The run's last output — the closing message, and `report.md`'s
verdict — reads for a non-team-member: what the plan says to
build, what's still undecided and who owns it, what was cut.
Everyday words, short sentences; a technical term that can't be
avoided is explained in a few words on first use. File:line
evidence and claim grades stay exact — it's the language around
them that simplifies.

## Boundary — who owns what

- **`plan-ui`** owns interface/UX design plans — a ticket that is
  really a design ask routes there.
- **`plan-system`** owns architecture, agent/coding systems,
  observability, efficiency — a ticket asking "where do logs go /
  how do we scale" routes there.
- **`plan-skill`** owns designing agent skills/procedures/evals.
- **`plan-researcher`** writes corpus files — "research X deeply"
  routes there; a plan that hits a knowledge boundary hands the
  topic over.
- **`coder`** owns line correctness + write-time checks — plan-code
  hands slices down; it doesn't write the code.
- **`executor`** owns spec→coverage forward — plan-code produces the
  spec/slices executor consumes.
- **`debugger-deep`/`debugger-survey`** own root cause and repo
  hunts — "X is broken" routes to debug when diagnosis IS the
  question; plan-code picks up once the fix-shape is known.
- **`reviewer`** owns diff defects — untouched.
- **`mr-description`, `test-steps`** unchanged — this skill ends
  where claims and human instructions begin.
