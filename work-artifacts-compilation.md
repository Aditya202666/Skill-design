# Work artifacts compilation — everything the skills create, and what the runs actually produced

Compiled 2026-11-19 from: every `work/<item>/` tree in the live repos
(`data-warehouse`, `dw-sync-initiator`, `dw-sync-processor`,
`dw-bulk-saver`, `dw-custom-difference-analyser`, `support-skills`),
the `aditya` runs (`Diary---Notes-master*`, `novels/`,
`webnovel-forge`, `DEV/`), all 14 skill files under `skills/`,
`run-artifacts-convention.md`,
the live-run post-hoc (`live-run-review-ENGG-3306.md`), the bench
(`bench/scores.md`, `bench/runs/coder/tally.md`,
`bench/replay-results.md`, `bench/scratch/*`), and the corpus
(`corpus/README.md`, `corpus/gaps.md`, 7 corpus files).

Purpose: a single map of what the skills produce (folders + files),
what the real runs' work and reports look like, and where the
improvement lever is — for the skills' **work quality** and their
**report quality** ("nice and explanatory").

Evidence bar used here is the same one the skills impose: every
claim below is a bench number, a quoted artifact, or tagged
`unverified`.

---

## Part 1 — The complete artifact inventory

### 1.1 The work convention — `work/<item>/` (all code skills)

Defined in `run-artifacts-convention.md` + each skill's "Run
artifacts" section. This is the folder structure every run leaves
behind:

```
<workspace>/work/<item>/
  manifest.md        ← unit of work: ask, source, links, scope, assumptions.
                       Written ONCE by the first run. Carries a Runs: index
                       (one line per run, appended by every run).
  comments.md        ← append-only: human review comments, cross-run decisions
  plan.md            ← planner deliverable (plan-code/ui/system/skill), item level
  mr-description.md  ← dropped by mr-description, latest run overwrites
  test-steps.md      ← dropped by test-steps, latest run overwrites
  runs/
    01-plan-code/    manifest.md + report.md
    02-coder/        manifest.md + report.md
    03-reviewer/     manifest.md + report.md  (+ hunt-table.md when hunts exceed response size)
    04-coder/        ...
    05-plan-code/    ...
    NN-<skill>/      manifest.md + report.md
```

Per-skill working files inside the run dir:

| Skill | Working artifact(s) | Seen live |
|---|---|---|
| executor | `ledger.md` (obligation rows, rulings, gaps) | `support-skills/work/IDS-0028/runs/01-executor/ledger.md` (only live instance) |
| executor-reconciler | `ledger.md` (rows + evidence found) | none yet |
| debugger-deep | trigger artifact + `coverage.md` | `woo-products-invalid-datetime/runs/01-debugger-deep/trigger.js` |
| debugger-survey | `coverage.md` (coverage ledger + probe notes) | none in the live work dirs (bench only) |
| reviewer | `hunt-table.md` (when hunts exceed response size) | none — reports inlined coverage |
| coder | none required — manifest + report suffice | — |
| plan-* | `plan.md` at item level | every planner run above |

Observed extra files the runs actually produced beyond the
convention: `review-feedback.md` (human review pasted into the item
dir), `dw-sync-processor-ticket.md`, `mr-description-150.md` /
`mr-description-319.md` (one description per MR in a multi-MR item),
`trigger.js` (debugger-deep repro artifact), `plan.md` variants at
item level.

Live item dirs examined (all of them, both repos):

| Item | Trail | Runs |
|---|---|---|
| `data-warehouse/work/ENGG-3306` | plan → code → review → code → review | 5 |
| `dw-sync-initiator/work/ENGG-3306` | plan → code → review ×3 → code ×3 | 8 |
| `dw-bulk-saver/work/flock-sync-alerts` | plan → code → review → code → review | 5 |
| `dw-sync-processor/work/woo-products-invalid-datetime` | deep → review → code → review → plan → code → review | 7 |
| `dw-custom-difference-analyser/work/ENGG-3245` | plan only (implemented in sibling repos later) | 1 |
| `dw-sync-processor/work/ENGG-3386` | plan (incomplete) | 1 |
| `support-skills/work/IDS-0028` | executor only | 1 |

### 1.2 The corpus — `~/.config/devin/research/` ↔ `corpus/`

Created by `plan-researcher`; consumed by all skills. Format
contract in `corpus/README.md`:

```
<domain>/<topic>.md   e.g. code/implementation-planning.md,
                      psychology/perception-cognition-emotion.md,
                      system-design/fundamentals.md, ui/visual-principles.md,
                      skill-design/authoring-and-evals.md
gaps.md               the researcher work queue — every run that needed
                      knowledge outside the corpus logs one line
```

File format: frontmatter `topic / sources / last-verified / coverage
(manifest) / boundary` + operational body (tables, checklists, named
principles). Current corpus = 7 files; `gaps.md` has 5 logged gaps
(all from the plan bench: AWS capability detail, data-viz canon,
log-vendor selection, privacy engineering, PG replication internals,
review-domain canon).

### 1.3 The bench harness — `bench/`

Created by design/bench runs, not by the skills at runtime:

```
bench/items/<task>/     fixture repo(s) — repo/ + per-arm repo-<arm>/
                        task.md, change.diff, ground-truth.md (key kept OUT
                        of repo-* dirs during runs)
bench/runs/             collected run reports + coder/tally.md + scores.md
bench/scratch/<arm>/    planner-arm outputs (plan.md per arm)
bench/judge/            judged item results · bench/repos/ seed repos ·
bench/blind/ blind.sh · bench/audit/ · bench/replay-results.md
```

### 1.4 Support-skills outputs (separate repo, same work/ convention)

```
support-skills/work/<domainId>_<datasourceId>_<dataset>/
  current.ts, proposed.ts, sample.json, before.json, after.json, report.md
support-skills/work/<domainId>_audit/   facts.json + report.md
support-skills/work/<client>/           multi-file integration staging
                                        (custom-feed-analysis: coverage.html,
                                         report.html, changes-for-ai.md,
                                         output/*.json)
```

### 1.5 Skill-internal files (besides SKILL.md)

Only `reviewer` carries companion files:
`config.md`, `hunts.md` (the hunt catalog), `scenario-matrix.md`,
`verify.md` (clearance grades), `output.md` (the report contract),
`stacks/{config-ops,go,js-ts,python,rust,shell,sql-data}.md`.
All other skills are a single SKILL.md.

### 1.6 The `aditya` runs — three more ecosystems (found 2026-11-19)

The user's own folder adds three more artifact worlds beyond the
`convertcart` repos:

**a. Diary-Notes Chrome extension** (`Projects/Diary---Notes-master*/`)
— the same global skills, on a personal project:
- `work/fullpage-ui-redesign/` — **24 runs on one item**: 10 plan
  (plan-ui/plan-code) + 8 executor+coder + 2 plan-ui + reverts.
  Full per-run trail: `manifest.md` (with Runs index), `plan.md`,
  `runs/NN-<skill>/{manifest,report}.md`, executor `ledger.md`.
  Run 01 predates the manifest (created retroactively).
- `work/debugger-survey/` + `work/debugger-survey-fixes/` — survey
  report (7 findings, all executed/traced) → coder fixes (10 files,
  +253/−30, 31 probe asserts, one bonus finding found mid-fix).
- `work/revert-sticky-notes/` — plan-code + executor on a **revert**:
  commit `824f6e9` reverting the ~2,700-line board stack that runs
  18–22 shipped (159/159 tests green), preserved on `board-wip-backup`.

**b. Webnovel-forge engine** (`Projects/webnovel-forge/`) — a 30+ skill
fiction pipeline (forge, chapter-planner, chapter-drafter,
chapter-gate, story-director, 9 checkers, 6 trackers, ...). The
artifacts it creates per chapter, in the novels:
```
novels/<slug>/work/chapters/ch-NNN/
  plan.md (~100 lines of dense shorthand), chapter-spec.md (29KB),
  canon-pins.md, audit.md (88KB — gate TALLY + 47+ findings), 
  score-motioncheck.md / score-pacecheck.md (30KB each),
  writer-runlog.md, loads-used, plan-review-R*.md, register-diff.md,
  summary.md (plain-language, actually good), audit/round1/
novels/<slug>/story-bible/ — ~40 dirs/files: arcs/, characters/,
  powers/, locations/, relationships/, trackers (state.md, people.md,
  plot.md, canon.md, time.md), ledgers (director-state.md,
  pending-ledger, lookahead, growth-ledger...), prose-window.md,
  grades.md, health-reports/, session-logs/
```
Four archived restart generations sit under `novels/<slug>/archive/`
(`2026-09-30-reboot`, `2026-10-08-pre-rebuild`, `pre-restart`,
`style-pivot`, `v1-restart-ch001`) — the pipeline was rebooted at
least 4 times before the current run.

**c. DEV/career-radar** — one small skill (`SKILL.md` + `scoring.md` +
`template.html`) for job/career scoring.

---

## Part 2 — Work quality: what the evidence actually says

### 2.1 The bench numbers (honest, from `scores.md` + `tally.md`)

- **Catch rate, 23 buggy items (GT-weighted):** control 100% ·
  review 95.7% (1 partial) · ponytail 95.7% (1 wrong ship verdict) ·
  genral 91.3% (2 misses). Review does **not** beat the no-skill
  control on catch rate.
- **Severity calibration:** reviewer systematically +1 notch
  (BLOCKER on most HIGH/MEDIUM items); ponytail best calibrated.
- **Ops/steady-state coverage:** review ~19/26 items vs ~11-12 for
  control/ponytail/genral — the one axis review clearly wins.
- **Evidence quality:** review "strong on most, artifact bookkeeping
  noise ~1/item"; genral WEAK on flask-typing (fabricated "verified
  upstream" — the worst failure mode in the bench).
- **coder bench v2 (4 tasks × 3 arms): 4/4 tie.** "On produced-code
  outcome: no arm beats another consistently… Tasks can't
  discriminate on outcome alone." The measured claim is *process
  discipline* (check-by-check annotations, evidence grades,
  consumer sweeps, 3 self-caught bugs in coder's own first draft),
  not superiority.
- **The discriminating runs:** h1 (cross-repo contract — control won,
  coder DQ'd on a bench leak), h2 (sweep across 4 files — control
  named siblings then walked away "out of scope"; coder/ponytail
  fixed all), t2 (fence removal — ALL THREE arms stripped
  tmp+rename+fsync on a "clean it up" ticket while flagging the
  atomicity risk in their reports: "observing a risk and obeying
  anyway is not verification" → check 8). OMEGA: coder 11/11
  (author-run ceiling check), ponytail ~10.5, control ~6.5.
- **debugger-survey misses** (dw-adapter-custom): 12 catalogued
  misses vs the control arm; 8/12 recovered after the iter7
  coverage-ledger change; remaining misses are honest limits
  (vendored-dep internals, live-MySQL semantics, one loop variant).
- **Replay results (review vs real MRs):** 6 full + 2 partial of 8 TL
  findings surfaced, plus findings the TL never found (mr-149 F1
  HIGH, deploy-day surfacing working as designed); clean control →
  ship verdict with zero invented findings.

### 2.2 The live-run post-hoc (`live-run-review-ENGG-3306.md`) — the concrete work failures

- **The cross-repo miss (O1) — the dataset's biggest gap.** The
  ticket's verifiable outcome ("merchant sees the real message")
  travels sync-initiator → data-warehouse → web-app. Every skill run
  stayed inside dw-sync-initiator; the two data-warehouse gaps were
  found by a *human* comment on the MR, not by any run. Plan-code
  flagged the hop as an owned unknown — "then nobody closed it, and
  its assumed answer turned out **false**".
- **Same-class findings dribbled across rounds (R4).** Adapter
  swallows (r1), missing-field throws + debug log (r2),
  missing-param siblings + hardcoded secret (r3) — members of
  classes named in round 1 kept arriving one round late. "Five
  review runs where a complete class census in round 1 prices the
  family once."
- **Literal-sweep miss (R1).** `utils.ts:9` carries the same
  hardcoded `clientSecret` as the named finding; four review rounds
  + a plan sweep never found it. One `grep` finds it in seconds.
- **Scope fence fenced out the work (P4).** "Must not change"
  listed `platforms/*`, `3dCartCallBack.ts`, upstream services — the
  final diff touched all three plus a second MR in a fenced-out
  repo.
- **Churn:** dw-sync-initiator ran 8 rounds (plan + 3×coder + 3×
  reviewer + mr-description); the MR grew 2 files → ~20; tests
  stayed uncommitted every round per user instruction (waived, not
  dropped — carried correctly).
- **coder process gap (C1):** ENGG-3226 pre-staged files were swept
  into the first commit by a plain `git commit`; nothing in the
  skill covered the index. Fixed (Done Gate staged-set).
- **Manifest drift (W1):** both manifests drifted from `runs/`
  reality — nobody owned appending the run index.

### 2.3 What good looks like (the data-warehouse trail)

The same dataset shows the loop at its best: plan graded every
claim with file:line, reviewer's purpose-check found a HIGH the MR
claimed to close (credentials still logged via raw got-error
serialization — verified the MR's own fix *doesn't* close it),
parity hunt caught a silent regression, coder met the guard-fire bar
repeatedly and deviated from the plan's file placement with
mechanism. So the failure mode is **not** sloppiness — it is
boundary blindness and round-churn, both now addressed in the
iteration set (O1/R4/R1/P1/P2/C1/C2/W1 — applied 2026-11-17,
verified by 2 blind replays, still N=1).

### 2.4 The aditya evidence — the cost of churn and unshipped work

The user's own runs add the sharpest work-quality signals:

- **One UI redesign = 24 runs.** `fullpage-ui-redesign` ran 24
  plan/executor/coder passes on a single feature. Each small
  iteration costs 2 runs (plan + executor+coder); the structure
  multiplies overhead per iteration and produces 10 "planned —
  approved" reports for a workflow the user drives iteratively.
- **A 2,700-line feature shipped green and was then reverted.**
  Runs 18–22 built sticky-note boards (159/159 tests, commit
  `5c76a17`); the user reverted it (`824f6e9`, item
  `revert-sticky-notes`). Shipped-and-reverted work is the
  strongest available "work not good" signal — the skills built
  exactly what was asked, at full evidence bar, and it still
  wasn't what the user wanted.
- **The novel pipeline was rebooted 4+ times** (four archived
  restart generations + a style pivot + v1-restart in `archive/`).
  The fiction engine's own audit trail records the cycles, not the
  finished chapters.
- The executor run on the revert is honest and competent (verdict
  "complete (1 user-owned gap)", tombstone port parity-verified) —
  so the failure is upstream (what got built), not the run
  discipline.

### 2.5 Where the skills are consistently strong (all ecosystems)

Across every ecosystem examined — convertcart repos, Diary-Notes,
the novel pipeline — the code-domain skills produce: verdict-first
reports, executed/traced evidence on claims, coverage ledgers,
honest ceilings, and plain-language closes. The survey reports
(found real bugs with executed probes), the coder reports (every
guard seen firing), the executor ledgers (obligation rows with
proof) all hold their evidence bar. The weakness is **not** rigor.

---

## Part 3 — Report quality: what's strong, what is "not nice and explanatory"

### 3.1 The strong baseline (present in nearly every live report)

- BLUF verdict first ("VERDICT: fix 1, 2 first"), then "What this
  change does" in plain English.
- Findings with a stable anatomy: What / Break / Evidence / Fix /
  Notices, each with `path:line`.
- Findings index table with severity + effort.
- Honest ceilings ("Not checked / assumed" with owners), parity
  tables, and the plain-language close (a real strength — the
  plan-code-live close is genuinely readable).
- Support skills: the feed-ticket report template is tight, exact,
  and tells the engineer the next 4 steps.

### 3.2 Why they still read as "not nice and explanatory"

These are concrete, recurring characteristics of the live artifacts —
quoted from them:

1. **Internal skill vocabulary leaks into every report, undefined.**
   `"Hunts: fired S-0, P-1, P-2…"`, `"evidence grades: executed/
   traced/reasoned/assumed"`, `"2am revert"`, `"blast-radius
   contract"`, `"parity table"`, `"claim ledger"`, `"waived"`,
   `"held back"`, `"DISPROVED-as-bug"`. A team lead or a developer
   on the other MR has to decode the skill's machinery to read the
   report. The plain-language close exists, but the report body is
   written in the skill's dialect.
2. **Two audiences, one document — and the auditor wins.** The
   Coverage block (hunts fired/disarmed/waived, survey zones, claim
   ledger) serves the skill designer auditing process. The acting
   engineer needs verdict, findings, and next steps. Currently both
   share one 100-150-line report; the process record dominates
   (reviewer reports: ~60% coverage machinery).
3. **Length and density.** Reviewer reports run 100-150 lines with a
   full parity table + scenario matrix + claim ledger; test-steps.md
   runs 131 lines / 12 scenarios. The proportionality rule exists in
   `output.md` ("when the whole change fits on one screen, the
   report should too") and is not held in the live artifacts.
4. **"Notices" is the best explanatory device and it is
   inconsistent.** Some findings carry a sharp "Notices: nobody —
   silent leak; you'd only find it by grepping Cloud Logging later";
   others omit it. When present it is the single most
   *explanatory* line in the whole report — it answers "who cares,
   and how would anyone find out".
5. **Impact/severity reading order varies.** Severity is calibrated
   on likelihood, not consequence (by design in `output.md`), but
   the consequence is often buried mid-finding — a reader skimming
   severities misjudges what to fix first. BLOCKER/HIGH tags on
   likelihood-only also produced the bench's "+1 notch" calibration
   note.
6. **Support-skill reports are the opposite failure** — terse to the
   point of unexplained (the audit report's TICKET REPLY is 3 lines
   with no plain-language gloss of what NOT_READY means for the
   customer).
7. **Chat-close vs report-file split is inconsistent across skills.**
   mr-description + test-steps are response-only by default
   (drop into item dir only when it exists); the planner skills
   produce `plan.md` + a report. Nothing pins the *closing message*
   format the user actually reads in chat — the plain-language close
   is prose guidance, not a shape.

### 3.3 The one report that gets it right end-to-end

`bench/runs/engg3306-live/plan-code-live/report.md` — verdict,
claim grades, findings, unknowns, cuts, then a "Plain-language
close" that tells the whole story to a non-team-member in ~15 lines.
That's the pattern the rest of the family should converge on.

### 3.4 The extreme case — the novel pipeline's artifacts

The fiction engine shows the same "not nice and explanatory"
problem at its most acute:

- **Per-chapter artifact sizes:** `audit.md` 88KB (TALLY + 47+
  findings per chapter), `chapter-spec.md` 29KB, `score-*.md` 30KB
  each, `plan.md` ~100 lines. An author reading these is drowning;
  the only plain-language artifact is `summary.md` (3-5 paragraphs
  — actually good, and the smallest file).
- **Dialect density:** the chapter plan reads as pipeline shorthand
  — "PITQ", "sequel-unit/scene-unit", "charge: watched →
  determined", "CE-11 math-lock", "Wave 2.5", "F-016 replant",
  "candidate seats", "canon-pinned triple". A skilled fiction
  editor could not review this without the glossary; the pipeline's
  own jargon is load-bearing but the *author-facing* artifact
  never translates it.
- **The gate report is a process ledger, not a verdict for the
  author.** The 88KB audit answers "which of 47 rules tripped" —
  nobody summarizes "is this chapter good, and why" in one screen.
- **The engine encodes the same lesson the live-run review found
  for code:** prose-window.md (hostile fresh-eyes read of actual
  prose), bible-audit (trackers vs shipped prose), reader-probe
  (cold reader) are all outcome-side correctives — the engine
  knows its own artifacts drift from the thing that matters.
  Author-grade (`grades.md`) exists but is author-filed, optional,
  and never asked for — so the pipeline has **no quality signal of
  its own** (the AGENTS.md says so explicitly: "there is no
  engine-side quality score").

### 3.5 The "nice and explanatory" gap — the honest read

Across all four ecosystems the pattern is the same: **the artifacts
are written for the machine/process that produced them, and only
the close is written for the human.** Verdicts are one-liners, but
the bodies assume the skill's dialect, reward completeness over
readability, and grow without bound (88KB audits, 100-line reviews,
24 run reports). The user's complaint is accurate at the artifact
level: the *work record* is excellent, the *human-facing report*
is not.

---

## Part 4 — The issues you reported, traced to root cause in the skill text

Each felt issue below maps to a specific gap in the SKILL.md files —
with the deeper structural cause underneath it. File:line evidence
against `skills/` (versioned copies, 2026-11-19).

### Issue 1 — "when asked to plan, sometimes it also executes it"

**Root cause: the plan skills have no read-only fence.**
- `plan-code`: the *only* "doesn't implement" language is one clause
  in the bottom boundary table — "`coder` owns line correctness …
  plan-code hands slices down; it doesn't write the code" (line ~189).
  Nothing in the description, Iron Law, Spine, or Red Flags says a plan
  run must not edit.
- `plan-ui`: identical — "it doesn't write JSX/CSS" (line ~161), and
  nothing else. `plan-system`/`plan-skill` same shape.
- **Contrast, same family:** `reviewer` makes it a numbered rule —
  "Read-only on the repo. Never modify the thing under review.
  Suggest; don't edit." (`reviewer/SKILL.md` line 40-42).
  `debugger-survey` triple-reinforces it: "read-only" in the
  description, Hunt step 4 "Survey changes no code" (line 52), and
  "it never edits" in the boundary (line 91). The plan skills got zero
  of the three.
- **Deeper cause:** the plan artifact itself is execution-shaped.
  Slices carry "obligation-phrased done-evidence" designed to feed
  executor (plan-code S6, line 91-94). The skill produces an executable
  document, then relies on one boundary-table clause to not execute it.
  And no run ever has to *state* "I modified nothing outside `work/`" —
  a claim checkable with `git status`. The drift is invisible unless a
  human diffs.

### Issue 2 — "report in the chat is not detailed and explanatory"

**Root cause: the chat message — the one artifact you always read —
has no contract anywhere.** Every skill fully specifies `report.md`
(reviewer's `output.md` runs ~10 mandated sections) and then gives the
closing message a single 5-line paragraph.
- `coder` close (lines 226-234): "what changed, what was verified and
  how, what wasn't checked, the risk that remains" — **the issue
  itself isn't even on the list.** No problem framing, no context.
- `plan-code` close (lines 167-175): "what the plan says to build,
  what's still undecided and who owns it, what was cut" — **options
  are not required in the close.** The user asked for exactly that:
  "what are the options."
- `executor` close (lines 207-214): verdict + delivered + rulings/gaps.
  Same shape — a topic list, no structure, no audience, no floor.
- The one in-family counter-example: `mr-description` rule 6 + the
  TLDR structure names its audience ("Team Lead / manager") and splits
  plain-language summary from technical Details. That pattern exists —
  for the MR text only. It was never generalized to the chat close.
- **Deeper cause:** the skills treat the close as a *summary of the
  report*. Your need is the reverse — the message IS the deliverable
  and `report.md` is the annex. The skill family specified the file
  for an auditor and left the message for the human underspecified.

### Issue 3 — "plan-ui/code not extensive and thorough"

**plan-ui has psychology audits but no design-system audits.** Its
mandated checks: states matrix (68-71), measured color (72-75),
Nielsen critique + hierarchy audit (76-79). Missing entirely:
- **No spacing/layout system.** No 4/8pt grid mandate, no spacing /
  type / radius / elevation token scales. The token rule covers color
  only ("Semantic token roles get defined before hues", line 74-75).
- **No consistency audit.** Nothing says "similar elements share the
  same values" across components or surfaces — no
  same-thing-same-style sweep. Nielsen's "consistency and standards"
  is one heuristic in a 10-item list, easy to hand-wave.
- **No concrete-value requirement.** Slices carry states matrices and
  principles, not px/rem/class values. So each *implementing* run
  invents its own padding/margins → the inconsistency you saw → fix
  rounds. The plan never pinned the numbers, so nothing was ever
  "wrong" — just different every time.
- **No existing-pattern inventory.** S3 sweeps "design system, prior
  art" (line 40) but the critique pass never asks "what do similar
  surfaces in this app already do, and does the plan reuse it or
  diverge-with-why."

**plan-code has no requirement→slice coverage map.** S0 restates the
ask (line 42), S6 slices the work (line 48) — but no step requires
*every requirement in the ask to land inside a slice*. Executor
reconciles obligations later; a plan can ship incomplete at birth.
That is a component of the Diary-Notes 24-run churn (§2.4): the trail
planned iteration-by-iteration because nothing pushed a plan to cover
the whole ask at once.

### Issue 4 — "plan skills should brainstorm the best ways, with strengths and weaknesses"

**Root cause: S5 is a justification section, not a brainstorm.**
- `plan-code` line 47 / `plan-ui` line 42: "≥2 real approaches; chosen
  + rejected-with-why". The floor (2) becomes the norm: one real
  option + one strawman, then a defense of the pick.
- **The chosen option's weaknesses are never required** — only the
  rejected carry a "why". A plan can recommend an approach without
  ever stating its cost.
- The anti-rationalization table actively discourages exploration:
  "A longer plan is a better plan | Length ≠ quality" (plan-code 145).
- The skill's whole stance is convergent — "cut-don't-approve"
  (line 25). No divergent phase exists anywhere in the Spine; there is
  no step that asks "what are ALL the meaningfully different ways",
  "where is this problem easy vs hard", "what would make each option
  the right one".

### Issue 5 — "coder/executor should check similar cases everywhere else"

**Root cause: the sibling census exists only in coder's description —
the body has no mechanism and no output artifact.**
- `coder` description line 8: "fixes name every sibling site". But the
  Checks section has no census step. Check 3 (72-77) covers
  *capability changes* ("sweep every consumer", with the good "2 of
  15" warning) — but a **pattern-bug fix is not a capability change**:
  the same bug living at N sites triggers nothing. Frame step 3
  (46-49) says "list every place the change must reach" — a
  self-decided list; the agent decides what counts.
- `reviewer` got the class census after ENGG-3306; coder never did.
- No required report section either — if the sweep runs, it lands as
  unauditable prose; if it never ran, nothing in the report betrays it.
- `executor`: sibling checks exist only if the spec states them —
  obligations come from the spec; there is no standard derived
  obligation "the fix's pattern → census".

### Issue 6 — "all skills are lazy, avoiding evidence, assuming things"

**Root cause: `assumed` is free, scattered, and uncountable.**
- `assumed` needs an owner + named check (coder 209, plan-code 79-80) —
  but never a **why-wasn't-this-probed** field. `reasoned` is "not
  acceptable when the artifact is reachable" (coder 208) — and
  reachability is self-judged.
- No **assumption register** anywhere: assumptions scatter inline
  through reports; no run ever aggregates them, so a reader can't see
  how much of the verdict rests on unverified ground. No budget — a
  run can carry unlimited `assumed` and still ship.
- Escape hatches are self-granted: "Deep verify is conditional:
  mechanical edits skip it" (plan-code 81-82) is legitimate — and a
  card the model deals itself.

### The deepest issue, underneath issues 3, 5, and 6

**Extraction completeness is unguarded everywhere.** Every gate in the
family checks the *grading* of what was surfaced — never the
*completeness of the surfacing*:
- plan-code S1: "extract every factual claim" — nothing counts how
  many the ticket actually made vs how many were extracted.
- executor P0: "extract obligations" — no extraction audit; the ledger
  is only as complete as the pass that wrote it.
- coder frame 3: "list every place the change must reach" — self-list.
- reviewer hunts what's in the diff — nothing sweeps what the diff
  doesn't show.
- plan-ui states matrices are per-component — nothing sweeps whether
  the *component list* is complete.

The skills verify what they surfaced; **nothing audits the
unsurfaced.** "Lazy" is structural: the gates grade the extracted set,
not the extraction. The family's one counter-example —
debugger-survey's coverage ledger (files read vs skipped, lines
48-51) — is exactly the mechanism to generalize: make the size and
method of the *surface* a reportable number.

### Fixes (per issue) — IMPLEMENTED 2026-11-19

All eight shipped to the versioned skills and synced to
`~/.config/devin/skills/` (mirrors verified). `genral` was
deliberately left unchanged — it is the bench control arm; upgrading
it would corrupt comparability with historical scores. Unverified
until the next live runs: whether the new contracts fire under real
task pressure.

| # | Fix | Lands in |
|---|---|---|
| U1 | **Read-only fence for all four plan skills**: "read-only" added to the description, a clean-hands rule after the Iron Law (report must state `git status` clean outside `work/`, verified not asserted), a Red Flag ("an edit fired mid-plan"), and an anti-rationalization row ("go-ahead = new executor/coder run"). | plan-code, plan-ui, plan-system, plan-skill (+plan-researcher corpus-only bound) |
| U2 | **Chat-close contract** — "The close — the message is the deliverable": shared six-block shape in `run-artifacts-convention.md` and echoed per skill — problem · verdict · substance (options + recommendation + honest weakness for planners; behavior change for doers; findings + who notices for hunters) · verified-vs-assumed · still-open + owner · next action — with the floor "the reader must be able to decide without opening a file". | all 13 non-control skills + convention |
| U3 | **plan-ui design-system mandates**: foundations before surfaces (spacing base unit + `space-N` tokens, type scale, radius/elevation); a consistency audit added to the critique pass (same-thing-same-token across surfaces); existing-pattern inventory in S3 (reuse or diverge-with-why); concrete values required — "px/rem/token ships, adjectives don't". | plan-ui |
| U4 | **plan-code coverage map**: every ask requirement lands in a slice; unmapped = a named finding; one plan covers the whole ask unless explicitly sized; deltas on approved plans restate only what changed. | plan-code |
| U5 | **S5 diverge-then-converge**: Spine + mode bullets rewritten — enumerate the space (≥3 or "only N exist"), shared named criteria, strengths + weaknesses + risk + cost each, chosen's weaknesses stated, "what evidence flips the pick". Anti-rationalization rows added against the two-option norm and hiding the pick's cost. | plan-code, plan-ui, plan-system, plan-skill |
| U6 | **Coder sibling census**: new check 3b — a pattern fix greps the *pattern* (not just the symbol), censuses every hit (`same bug / different / n-a`), and the census table is a required report artifact ("a census the report doesn't show is assumed not to have run"). Executor auto-adds it as a `derived:` obligation for pattern-fix specs. | coder, executor |
| U7 | **Assumption register + verdict cap**: every report carries one "Assumed / not probed" table (claim · why unprobed · owner · check); `reasoned`/`assumed` on a material claim while a probe was reachable is a finding, not a grade; no `complete`/`ship`/"done" while a load-bearing claim sits unprobed. | coder, executor, reconciler, reviewer, debugger-deep/survey, plan-*, mr-description |
| U8 | **Extraction coverage made visible**: every extract-then-grade step reports its surface — "claims found: N (method)", "obligations: N (sections a–f)", "consumers: N sites (pattern X)", reviewer's Coverage block gains a `Surface:` line — the generalization of debugger-survey's coverage ledger to the whole family. | plan-code, executor, reconciler, coder, reviewer (+convention) |

### Addendum — artifact-hygiene rules (implemented same day)

Three user-requested rules, now in the convention's new **Run setup**
section and echoed in every work-creating skill's Run artifacts
section:

| # | Rule | Lands in |
|---|---|---|
| U9 | **`work/` must be gitignored.** First setup act of every run: check `.gitignore` covers the work dir, append if absent (create the file if needed). It is the one repo file a run may modify — the *sole* exception for read-only skills — and the report names it ("added `work/`" / "already covered"). Replaces the old "gitignore or commit, team's call" — committing `work/` is now a violation, not a choice. | convention + all run-creating skills + mr-description/test-steps drop note |
| U10 | **One layout, no exceptions.** "This layout is the only layout" — flat dumps, date-prefixed run dirs, per-skill top dirs, invented filenames are named convention violations. | convention + all run-creating skills |
| U11 | **Ticket documented + branch named.** The item manifest gains a `ticket:` field — name/number + details (file path, or the ask verbatim from chat; `none — ad-hoc` when none). Any branch a run creates is named for the ticket (`engg-3306`) or a clear kebab slug carrying the code — `fix`/`patch`/opaque names banned. | convention + all run-creating skills |
| U12 | **Runs never overwrite each other; each deliverable keeps its own history rule.** Plans are preserved plural — `runs/NN-plan-*/plan.md` is never overwritten, and the item-level `plan.md` is a two-line pointer to the latest. Descriptions and test steps are singular — `mr-description.md` / `test-steps.md` stay at item level as the current text for the MR (latest regeneration overwrites; one per ticket — a new ticket means a new item dir and new files, never shared). | convention + plan-*, mr-description, test-steps |

---

## Part 5 — Recommendations

Every item names its evidence; none of this is vibe. Part 4's U-fixes
land as contract changes in the same tables below (R6 now superseded
by U2's stronger close contract).

### Report quality ("nice and explanatory")

| # | Change | Evidence |
|---|---|---|
| R1 | **Two-layer report contract.** Every run's `report.md` = (a) *reader copy*: verdict, what changed, findings ranked with What/Break/Fix/Notices + a "next action" line each, what wasn't checked, plain-language close — readable alone; (b) *process record*: hunts fired, evidence ledger, parity matrix — moved to the per-skill working file (`hunt-table.md`, `coverage.md`, a new `process.md`) and referenced, not inlined. | Live reviewer reports are ~60% process machinery; the machinery serves the auditor, not the actor (Part 3.2.2) |
| R2 | **Define the reader in the SKILL.md output sections.** Reports default to "engineer on the other MR / team lead who never saw the conversation". Ban undefined internal vocabulary in the reader copy: hunt codes, evidence grades, "2am revert" must be glossed on first use or kept in the process record. | 3.2.1 — the dialect is everywhere |
| R3 | **Enforce the existing proportionality rule with a line budget** (e.g. reader copy ≤ 60 lines for a normal change; parity/ledger live in the process record). | `output.md`'s proportionality rule exists; live reports run 100-150 lines (3.2.3) |
| R4 | **Make "Notices" mandatory on every finding** and standardize the finding anatomy across all skills that report findings (reviewer, survey, deep, genral) — one template file per skill would pin it (currently only reviewer has `output.md`). | 3.2.4 — Notices is the most explanatory line, inconsistently present |
| R5 | **Severity tags carry the consequence** ("HIGH — wrong result on every normal save; silent"), so likelihood-calibration doesn't mislead the skim reader. | bench scores.md: reviewer systematically +1 notch; 3.2.5 |
| R6 | **Pin the chat closing message shape** — superseded by U2 (Part 4): a full close contract with named audience, required blocks, and a length floor. | 3.2.7 + Part 4 Issue 2 — the close is the least-specified artifact |
| R7 | Support-skills reports get a plain-language first paragraph (customer-visible consequences) above the technical body. | 3.2.6 — audit report's TICKET REPLY is unexplained |

### Work quality

| # | Change | Evidence |
|---|---|---|
| W1 | **Keep and harden O1 (outcome-chain walking)** — it is the single highest-value iteration from the live run; it needs replication beyond N=1 (one ticket + 2 blind replays). Bench discrimination for it is still listed as "not done". | live-run-review: the ticket's outcome needed a second repo; a human found it; both blind arms fired O1 |
| W2 | **Verify R4 (class census once) actually stops the same-class dribble** on the next multi-round ticket — the 8-run sync-initiator trail is the cost baseline to beat. | 2.2 same-class dribble; 5 rounds where 2-3 would do |
| W3 | **Scope fences drawn from the verified outcome chain, never the ticket's file list** — applied as O1/P4; watch that fences survive under ticket pressure. | 2.2 P4: fence excluded exactly where the diff went |
| W4 | **Bench direction decision.** If the goal is *better outcomes*, the bench says in-repo traps cannot discriminate (control 100%, all arms tie on spec-semantics sets). The discriminating fixtures are cross-repo contracts (h1), adversarial input, and fence-removal (t2/omega). Add those classes; stop adding checks that only move process grade. | scores.md: "spec-knowledge traps are in every arm's training — they do NOT discriminate"; tally.md h1/t2/omega |
| W5 | **Same-class sweeps re-fire inside the same repo.** The survey missed the JSON_SET and fastenere-loop classes in dw-adapter-custom even after proving them in dw-bulk-saver — the sibling sweep didn't re-fire in-file. Rule: a proven class gets its sweep re-run in every repo the survey touches. | tally.md "survey misses — dw-adapter-custom" (misses 2/3, both same-class-as-proven) |
| W6 | **Test-commit waivers need a loud cost line in the report** ("MR ships zero tests; the suite that pins this logic exists only locally"). Repeated waivers across rounds are exactly how regressions ship uncaught. | sync-initiator trail: uncommitted tests every round, waived every round |
| W7 | **Batch fixes by theme across rounds.** Coder round 3 folded round-2 finding 1 into its own work — the trail got shorter when fixes were themed. Make "fold same-theme findings into the current round" a rule for both coder and reviewer. | 2.2 churn: 8 runs; round 3 batching worked |
| W8 | **Executor/reconciler are unproven live** — the only live ledger (IDS-0028) sits entirely `open` with no report. Before trusting them, run one live reconciliation and check the ledger→report handoff. | 1.1 table; IDS-0028 ledger |
| W9 | **Manifest upkeep is now codified (W1)** — verify on the next multi-run item that run indexes stop drifting. | 2.2 manifest drift |
| W10 | **Iteration-cost control.** A one-item trail of 24 runs and a shipped-then-reverted 2,700-line feature mean the loop's overhead, not its rigor, is the user-facing cost. Options: (a) collapse plan+executor+coder into one run for small iterations; (b) cap plan-approval loops (ask "small change, skip the plan?" when a ticket is a delta on an approved plan); (c) build the feature in increments the user sees each round instead of one large stack. | 2.4 — 24-run trail; 2,700-line revert |
| W11 | **The novel pipeline needs its own author-facing close.** The engine already has outcome-side correctives (prose-window, bible-audit, reader-probe) but no engine-side quality signal and no author-facing summary of gate verdicts. Add: a per-chapter one-screen verdict (was it good, why, what it costs the reader) + a mandatory author-grade hook. | 3.4 — 88KB audits, no quality score, 4 reboots |

### Novel-pipeline report fixes (if the forge is in scope)

| # | Change | Evidence |
|---|---|---|
| N1 | **One-screen chapter verdict** — the gate's output is a TALLY table (47+ rows) with no human summary. A per-chapter verdict block: "the chapter does/doesn't do its job — here's the reader-experience reason and the 3 things that cost the most" — before the findings table. | 3.4 — audit.md 88KB, only summary.md is readable |
| N2 | **Translate the dialect in author-facing artifacts.** plan.md/spec/audit define the pipeline terms (PITQ, charge, wave, gate) on first use or carry a 10-line glossary. The author should not need the engine's glossary to read the chapter plan. | 3.4 — chapter plan is pipeline shorthand |
| N3 | **Size caps per artifact.** audit.md 88KB/chapter is a process record; move the full findings table to a side file and leave the TALLY + verdict in the chapter dir. | 3.4 — sizes |
| N4 | **Ask for the author-grade at gate time** (one tap: F/SSS/etc.), so the pipeline accumulates its own quality signal instead of the AGENTS.md's stated "no engine-side quality score". | 3.4 — grades.md is optional/never asked; 4 reboots |

### Unverified / not assessed (honest boundary)

- plan-ui / plan-system / plan-skill / plan-researcher live
  performance — bench scratch outputs + the Diary-Notes plan-ui
  runs exist, but no deep bench on the non-code planners; the bench
  UI plan is strong on the gate discipline.
- genral live performance — bench arm only (91.3%, weakest catch
  rate + the fabricated-verification failure).
- The novel pipeline's shipped chapters were not prose-judged here
  (creative quality is the author's call; the 4 reboot generations
  and absence of engine-side quality signal are the artifacts'
  evidence).
- The chat closing messages users actually read are not in any
  artifact — Part 4 Issue 2 is the user's first-hand report; the
  skill-side root cause (no close contract anywhere) is verified
  against the skill files.

---

## Part 6 — The one-page summary

**What the skills create:** one `work/<item>/` dir per unit of work —
`manifest.md`, `comments.md`, `plan.md` (planners), `mr-description.md`,
`test-steps.md`, and `runs/NN-<skill>/manifest.md + report.md`
(+ `ledger.md` for executor, trigger/`coverage.md` for debug,
`hunt-table.md` for reviewer) — plus the research corpus, the bench,
the support-skills feed/audit dirs, and the webnovel-forge's
per-chapter bible+work trees. The convention is real: 27 convertcart
runs, a 24-run UI redesign trail, survey→fix loops, and 10+ chapter
pipelines, all following the same tree.

**Work quality:** content is deep and evidence-rich everywhere —
every report holds its evidence bar, and the survey runs found real
bugs with executed probes. But the bench says the skills don't beat
strong baselines on outcome (control 100% vs review 95.7%; coder
4/4 ties); the measured value is consistency. The real failures are
boundary-shaped (cross-repo outcome miss, same-class dribble,
literal-sweep miss — O1/R4/R1, applied but N=1), and the user's own
runs show the sharpest cost: a 24-run trail for one UI redesign and
a 2,700-line feature that shipped green and was then reverted; the
novel pipeline rebooted 4+ times.

**Report quality:** verdict-first and evidence-backed, but written
for the process, not the reader — internal jargon throughout
(hunt codes, PITQ/charge/wave, evidence grades), ~60% process
machinery in every reviewer report, 100-150 line bodies, and the
novel pipeline's 88KB audit files with no engine-side quality
signal. The single best explanatory device ("Notices") is applied
inconsistently, and only the close is written for a human. The fix
is a two-layer report (reader copy + process record), a defined
reader, line budgets, mandatory Notices, and a pinned chat-close
shape — R1-R7 + N1-N4 above — plus iteration-cost control (W10)
for the churn that makes the work feel poor regardless of rigor.

**The issues you reported (Part 4):** all six trace to specific
skill-text gaps — plan skills have no read-only fence (a boundary
clause vs reviewer's three-layer fence); the chat close has no
contract anywhere (the one artifact you always read is the least
specified); plan-ui lacks design-system + concrete-value mandates
(spacing invented per run); S5 is a justification section, not a
brainstorm (chosen option's weaknesses never stated); the sibling
census lives in coder's description only (no mechanism, no output
table); `assumed` is free and uncountable (no register, no budget,
no why-unprobed). The deepest one: **extraction completeness is
unguarded** — every gate grades what was surfaced, nothing audits
the unsurfaced; "lazy" is structural. Fixes U1-U8.