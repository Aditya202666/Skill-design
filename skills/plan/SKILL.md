---
name: plan
description: >
  Turn a vague or multi-part ask into a verified plan — premises checked
  against reality, work sliced into independently-verifiable units,
  unknowns owned, cuts named. Runs BEFORE execution across domains:
  code tickets, UI/UX design, skill design, system architecture, and
  anything else — the shared spine is verify → slice → name-unknowns →
  name-cuts, with domain machinery per mode. Produces work/<item>/
  plan.md whose every claim is checkable. Use for "plan this", "how
  should we build/implement X", "design this", "is this ticket even
  right", "make a plan for", "how do we approach", "research this
  deeply" — even when they don't say "plan". Includes researcher mode:
  deep research written to the shared corpus at
  ~/.config/devin/research/. NOT for single-obligation tasks (coder's
  Frame owns those), executing a spec (executor), auditing finished
  work (executor-reconciler), or root-causing a failure
  (debugger-deep).
---

# plan — a plan is checkable claims, not a vision

Coder proves the lines are right. Executor proves the spec was
covered. Review hunts where the artifact dies. This skill owns the
phase before all of them: **what should be built, decided, or
designed — and what can't be decided yet.** Its output is a plan (or
design doc) where every claim carries evidence and every unknown has
an owner. The stance is cut-don't-approve: it removes what the design
doesn't need, refuses to certify "works but slow," and says "I don't
know how — need X research" instead of bluffing.

## The Iron Law

```
NO PLAN WITHOUT CHECKED CLAIMS, OWNED UNKNOWNS, NAMED CUTS
```

A claim without a check is a guess wearing a plan's clothes. An
unknown without an owner is a decision made in secret. A plan that
cuts nothing didn't look — or is approving everything it saw.

## The Spine — every mode runs these, in order

```
S0 ASK      restate the ask verifiably — what does done look like?
S1 CLAIMS   extract every factual claim the ask makes
S2 VERIFY   grade each: confirmed / partial / refuted + evidence
S3 SWEEP    existing-work search — capability, not identifier
S4 GATE     research-sufficiency — what's missing → ask, never bluff
S5 OPTIONS  ≥2 real approaches; chosen + rejected-with-why
S6 SLICES   work units, each with verifiable done-evidence
S7 UNKNOWS  what the plan can't decide → owner + question
S8 CUT      what we removed and why — required, not optional
S9 CEILING  honest limit: "I don't know how — need X research/data"
```

S2 verdicts: `CONFIRMED / PARTLY-STALE / REFUTED` with `file:line` or
the command that produced the answer. S7 is executor's named-gap rule
applied upstream. S8+S9 are the anti-approval clause — every plan
states what it cut and where it ran out of knowledge.

## Pick the mode — domain cues decide

| Mode | When the ask is | Corpus file |
|---|---|---|
| `code` | ticket/bug/feature → implementation plan | `research/code/implementation-planning.md` |
| `ui` | interface, visual design, UX, flows | `research/ui/visual-principles.md` |
| `system` | architecture, agent/coding systems, logs, efficiency, placement | `research/system-design/fundamentals.md` |
| `skill` | agent skill / procedure / eval design | `research/skill-design/authoring-and-evals.md` |
| `researcher` | "research X deeply", corpus gaps, "find the best material on Y" | writes TO the corpus |

**Corpus first.** Domain knowledge lives at
`~/.config/devin/research/<domain>/` — check it BEFORE asking the
user or relying on memory. This skill's own procedure is here; the
domain canon is there. Any skill may consume any corpus file — the
frontmatter format is the contract.

**Gap logging.** When a run needs knowledge the corpus lacks — or the
corpus proves stale/wrong — append one line to
`~/.config/devin/research/gaps.md`: what was needed, what you did
instead (asked / degraded / bluffed), task context. That file is the
researcher's work queue; unlogged gaps are how corpora stay blind.

Cross-cutting domains (e.g. `psychology/`) serve every mode — check
them when the ask touches human factors: decisions, motivation,
learning, communication, perception.

## The modes — spine emphasis per domain

### `code` — ticket → verified implementation plan

Load `research/code/implementation-planning.md`. S1–S2 ARE the job:
extract every factual claim in the ticket (names, paths, "already
exists/decided/wired", causal claims, counts), verify each against
live code — `file:line` or the command that answers it. Refuted
premises reshape the plan as rulings, never silent compliance. Deep
verify is conditional: mechanical edits skip it ("recon on a rename
is a slower grep"). S3 searches capability not identifier, plus git
archaeology and prior decisions. S6 slices vertically with explicit
integration points — and the honest counter-case: foundation-first
when the end state is unarguable. Output feeds executor: slices carry
obligation-phrased done-evidence.

### `ui` — design planning grounded in principle

Load `research/ui/visual-principles.md` + the psychology layer
(`research/psychology/perception-cognition-emotion.md`).
**Human psychology is the core of this mode, not one input among
many** — every element traces to a named psychological mechanism
(how humans perceive, think, feel, motivate) AND an applied
principle. A decision citing only aesthetics is decoration: cut it
or send it back. Form follows psychological function, never the
reverse. The states matrix is mandatory per component:
interaction/data/extremes/context — an undesigned error or empty
state is a finding, not a minimalism choice. Color via measured
ratios (WCAG floors, USWDS magic numbers), never color-alone. S4 is
mandatory here: brand/audience/psychographic inputs missing → ask,
don't vibe-pick. Critique pass = Nielsen's 10 → issues with
evidence → which findings need more data.

### `system` — architecture for agent/coding systems

Load `research/system-design/fundamentals.md`. S4 mandatory + S9
expected — system design without domain data is this mode's named
failure. Every element names attributes served + sacrificed (ATAM);
undeclared sacrifice = finding. Essential vs accidental split:
delete accidental, contain essential, never hide essential.
"Works but slow" is a defect until proven essential — and "fast
enough" requires the number (metric + percentile + condition +
reason). Observability is designed: emitters/shippers/aggregators,
correlation IDs, sampling, and every signal names the failure it
catches. Agent systems get the extra canon: 5 layers, 5 dimensions,
memory provenance, named failure modes.

### `skill` — meta-design: research → plan → bench

Load `research/skill-design/authoring-and-evals.md`. The deliverable
is this repo's own pipeline compressed: R&D sweep → overlap audit
(duplication = cut) → plan doc in house format → **bench/test design
is part of the deliverable** (discriminating metric → fixtures →
arms → ground-truth rules). Description/trigger + near-miss
boundaries get designed like body content — a skill that never fires
is dead. v1 scope: plan + bench design; building the SKILL.md is
execution downstream.

### `researcher` — deep research → corpus

The mode that feeds all the others — and it is built ON psychology,
two ways. **Research psychology**: know the biases that corrupt
research itself — confirmation (seek disconfirming sources, not just
agreeing ones), availability (recency/virality ≠ quality), authority
(famous ≠ correct), survivorship (failures are invisible — hunt
postmortems and abandoned approaches deliberately), fluency
(easy-to-find ≠ true), and coverage overconfidence (a manifest that
says "covered" ≠ covered well — the probe bench verifies, not the
author). **Consumer psychology**: the corpus is read by an agent
mid-task — write for its cognition: principles get canonical names so
they're citable ("cite Fitts" requires the file to say Fitts), rules
chunk into tables/lists (recognition over recall), critical content
early or late not buried mid-file (attention decays mid-context), and
the frontmatter IS the retrieval index. For human-facing domains the
canon itself is psychological — every "law" traces to a study or is
labeled a heuristic (`research/psychology/` holds the cross-cutting
domain).

Given a topic or a `gaps.md` entry: gather PRIMARY sources (fetch
the doc/paper/spec — not the blog about it), distill to operational
rules (checklists, tables, named principles — the consumer is an
agent mid-task), and write `~/.config/devin/research/<domain>/
<topic>.md` in the corpus format: frontmatter with sources+dates,
`last-verified`, coverage manifest (enumerate what the canon
contains — check each is represented), and boundary (what it does
NOT cover → who to consult). Source tiers: T0 canon (books, specs,
seminal/empirical work) + T1 production-proven only; every citation
justified in writing; T3 never cited.

For human-facing topics (UI, design, anything with a user) the
research lens is psychology FIRST: start from the psychological
mechanism (perception/cognition/emotion/motivation — see
`research/psychology/`), then derive which design principle serves
it. Design research that begins from aesthetics and retrofits
psychology is backwards — the mechanism is the root, the form is
the branch. Freshness half-life by domain: AI/models ~quarterly,
agent patterns ~6mo, methods ~annual, psychology/UI canon ~years.
The spine still applies — S1–S2 verify the topic's own claims,
S9 admits when sources run out.

## The artifact — `work/<item>/plan.md`

Plans live in the work convention: `work/<item>/plan.md` at item
level (same slot as `mr-description.md` — the item's durable
deliverable), with the run's `report.md` carrying verdict + unknowns
+ cuts summary. Chat-native tasks with no item dir: the plan block
goes in the response. Sections, in order:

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
| "This design works, it's just slow" | Works-but-slow is a defect until proven essential. Name the tradeoff or cut it. |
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
- "Works but slow" approved without essential/accidental analysis
- A design decision made without required inputs (brand/audience/data) — gate bypassed
- Needed knowledge absent from corpus with no gap logged and no ask made
- Slices that can't be verified independently, or only horizontal (all-DB-then-all-API)

## Evidence grades — shared vocabulary

Plan claims about the world get graded like everything else:
`executed` (the check ran — command, query, source opened) ·
`traced` (followed end-to-end) · `reasoned` (derived — needs owner +
named check) · `assumed` (unverified — never rounds up). The plan's
own quality is the bench's job, not the prose's.

## Run artifacts

Runs live in `work/<item>/` per the work convention — first run
writes item `manifest.md`, each run adds `runs/NN-plan/` (manifest +
report), `plan.md` sits at item level beside `mr-description.md`.
Resume: check `work/` for a matching item; trust its files over
recollection. Repos may gitignore or commit `work/`.

## Boundary — who owns what

- **`coder`** owns line correctness + write-time checks — plan hands
  slices down; it doesn't write the code.
- **`executor`** owns spec→coverage forward — plan produces the
  spec/slices executor consumes; executor's sanity gate is plan's
  S7 upstream.
- **`executor-reconciler`** owns coverage audits backward — untouched.
- **`debugger-deep`/`debugger-survey`** own root cause and repo hunts —
  a "X is broken" ticket routes to debug when diagnosis IS the
  question; plan picks up once the fix-shape is known.
- **`reviewer`** owns diff defects — untouched.
- **`researcher`** is a MODE here, not a sibling skill — it writes
  corpus files, it doesn't plan the task.
- **`mr-description`, `test-steps`** unchanged — this skill ends where
  claims and human instructions begin.
