# Skills Design — benchmark & design repository

Companion repo to the live global skills in `~/.config/devin/skills/`.
This is where skills are designed, versioned, benchmarked, and iterated.

## The skills

| Skill | Lives at (live) | Versioned copy | Owns |
|---|---|---|---|
| `reviewer` | `~/.config/devin/skills/reviewer/` | `skills/reviewer/` | Post-hoc diff/change-set hunting |
| `coder` | `~/.config/devin/skills/coder/` | `skills/coder/` | Write-time verification discipline |
| `debugger-survey` | `~/.config/devin/skills/debugger-survey/` | `skills/debugger-survey/` | Repo bug catalog, read-only |
| `debugger-deep` | `~/.config/devin/skills/debugger-deep/` | `skills/debugger-deep/` | Symptom → reproduced cause → verified fix |
| `noter` | `~/.config/devin/skills/noter/` | `skills/noter/` | Persistent notes + todos — global cross-repo memory store |
| `executor-reconciler` | `~/.config/devin/skills/executor-reconciler/` | `skills/executor-reconciler/` | Coverage audit — was everything asked produced |
| `plan-code` | `~/.config/devin/skills/plan-code/` | `skills/plan-code/` | Code ticket/bug/feature → verified implementation plan |
| `plan-ui` | `~/.config/devin/skills/plan-ui/` | `skills/plan-ui/` | Interface/UX design grounded in psychology — gate on missing brand/audience inputs |
| `plan-system` | `~/.config/devin/skills/plan-system/` | `skills/plan-system/` | Architecture, agent/coding systems, observability, efficiency — ATAM + essential/accidental |
| `plan-skill` | `~/.config/devin/skills/plan-skill/` | `skills/plan-skill/` | Skill/procedure/eval design — overlap audit, anti-duplication, bench design |
| `plan-researcher` | `~/.config/devin/skills/plan-researcher/` | `skills/plan-researcher/` | Deep research → shared corpus at `~/.config/devin/research/` |
| `mr-description` | `~/.config/devin/skills/mr-description/` | `skills/mr-description/` | MR/PR description evidence bar |
| `test-steps` | `~/.config/devin/skills/test-steps/` | `skills/test-steps/` | How-to-test generation |
| `tester` | `~/.config/devin/skills/tester/` | `skills/tester/` | The fearful tester — test authorship, named kills + seen-red; committed artifact = e2e-tests only |
| `genral` | `~/.config/devin/skills/genral/` | `skills/genral/` | Baseline general-review arm |
| `scout` | `~/.config/devin/skills/scout/` | `skills/scout/` | Evaluative screening — "which X" → criteria×candidates evidence matrix |
| `council` | `~/.config/devin/skills/council/` | `skills/council/` | High-stakes decision structure — intake, briefs, seats, chaired verdict + journal |
| `novel-premise` | `~/.config/devin/skills/novel-premise/` | `skills/novel-premise/` | Book-level design: premise contract + MC/opposition/world specs |
| `novel-architect` | `~/.config/devin/skills/novel-architect/` | `skills/novel-architect/` | Book/arc/phase maps — the spans above the chapter |
| `novel-planner` | `~/.config/devin/skills/novel-planner/` | `skills/novel-planner/` | Continuity state, open loops, direction briefs; owns `tools/` |
| `novel-sketcher` | `~/.config/devin/skills/novel-sketcher/` | `skills/novel-sketcher/` | Idea → spec-complete chapter sketch (want/price/questions/beats) |
| `novel-writer` | `~/.config/devin/skills/novel-writer/` | `skills/novel-writer/` | Sketch → ~1–1.5k-word chapter, formula card + cold-reader verify |
| `novel-entity` | `~/.config/devin/skills/novel-entity/` | `skills/novel-entity/` | Any story entity at spec depth (people/creatures/places/abilities/orgs) |
| `novel-runner` | `~/.config/devin/skills/novel-runner/` | `skills/novel-runner/` | Pipeline routing — run-state ledger, names the next skill |

Sync rule: live and versioned copies are mirrors — copy the whole dir
after every edit (`cp -r ~/.config/devin/skills/<name> skills/<name>`),
never edit only one side. They are duplicated, not symlinked, by
design (see REPORT.md).

## Directory map

- `skills/` — versioned copies of the live skills
- `research/` — all R&D: `review-competitive-rnd.md` (original review
  teardown), `coder-competitive-rnd.md` (addyosmani/obra/karpathy/
  done-gates), `agent-failure-taxonomy.md` (trajectory studies —
  false premise 30.7% + spec neglect 14.9% of decisive errors),
  `readability-principles.md` (Tidy First / Fowler / Google canon),
  `debug-skill-rnd.md`, `executor-skill-rnd.md`,
  `plan-skill-rnd.md` (planner R&D — five modes incl. researcher +
  corpus adequacy benchmark)
- `corpus/` — versioned mirror of `~/.config/devin/research/` (the
  shared domain-knowledge corpus; format contract in its README,
  `gaps.md` = researcher work queue)
- `bench/` — the benchmark harness
  - `bench/items/<task>/` — fixture repos (`repo/`, per-arm
    `repo-<arm>/`), `task.md`, `change.diff`
  - `bench/items/<task>/ground-truth.md` — the answer key
  - `bench/runs/` — collected run reports + `coder/tally.md`
  - `bench/replay-results.md` — review replays against the real MRs
- Design/analysis docs at root: `design.md`, `coder-skill-plan.md`,
  `executor-skill-plan.md`, `planner-skill-plan.md`, `run-artifacts-convention.md` (`work/<item>/`
  manifest/comments/runs convention — design doc; the LIVE canon skills
  cite is `~/.config/devin/research/agent-ops/run-and-report.md`,
  mirrored at `corpus/agent-ops/`), `gap-assessment*.md`,
  `REPORT.md`, `benchmark-report.md`, `competitive-matrix.md`,
  `review-gaps-analysis*.md`

## Benchmark rules (learned the hard way)

- **Ground truth NEVER inside `repo-$a` dirs** — agents read sibling
  files mid-run. During a run the key lives outside the repo tree;
  commit it into `items/<task>/` after scoring.
- **Per-arm repo copies** — never share `repo/` between arms; agents
  clobber each other.
- **Rebuild pristine fixtures from seeds before each wave** — earlier
  arms leave finished work behind; verify content, not just mtime.
- **Terse tickets, no hints** — hinting the trap makes the test
  non-discriminating.
- **Landmines outside the repo** discriminate; traps findable by
  reading the repo get found by every competent arm.
- **Score the produced code against the key, not the report** — agents
  overclaim verification; audit final file state + run probes.
- **Watch for rate limits mid-wave** — a killed run may have partially
  written before dying; reruns need re-pristined fixtures.
- Blame-investigation principle: trace the failure before classifying
  it — a "miss" is often a contaminated fixture, not a skill gap.

## R&D log

- `d3e563b` review skill research + competitive teardown
- `2977b19` review iter8 (P-3 rejection surface, activation pairs,
  artifact-first, sibling sweep, owner-required assumptions)
- `b1dde0e` coder built (7 checks + evidence grades)
- `74e0368` coder iter9 (check 8 — name the protection)
- `677a687` coder iter10 (restructure on proven skeleton: Iron Law,
  Frame, anti-rationalization table, red flags, 3-fix escalation)
- `88c9c73` omega bench (11 landmines; control 6.5, ponytail 10.5,
  coder 11 — <20% bar unreachable when incident framing invites audit)
- iter11 (this commit): readability block added to coder (flat-over-
  nested, name-over-comment, constants hoisted, one level of
  abstraction, return-the-expression, delete>add, house style)
- `1b6dc9d` live-run review iter (ENGG-3306, first non-bench data):
  outcome-edge invariant — "the repo edge is not the outcome edge",
  forward twin of debugger-deep's rule — into plan-code/reviewer/
  coder/executor/reconciler/mr-description + 7 mechanics (literal
  sweep, class census, staged-set, plan-unknowns, cut-evidence,
  runs index); analysis in live-run-review-ENGG-3306.md
- unbounded-consumers iter (this commit): contract frozen by default
  when the consumer set can't be enumerated — exported/published/
  external consumers make a local grep the edge of the map, not
  clearance. coder check 3 + anti-rat row; reviewer D-3 block +
  R-1 callers + operative row; plan-code S5 preserving-shape option +
  S6 expand→contract widened off data-only + anti-rat row;
  plan-system twin clause.
- git-mr-workflow iter (this commit): canon + mirrors — convention
  doc gains "Git & MR workflow" (fetch-before-inspect, branch from
  origin/beta default + domain-scoped/named→master, never commit on
  master/beta incl. cherry-picks, merged+head check before re-push,
  no MR comments without explicit ask, mrs.md ledger at raise time)
  + multi-MR layout (`mrs.md` + `mrs/<slug>/`, replaces singular
  item-level mr-description/test-steps). Mirrors: coder setup + done
  gate + 3 anti-rat rows + red flag; executor setup + stop-list;
  mr-description/test-steps per-MR paths + ledger duty +
  generate-don't-post; reviewer right-base + comment gate;
  plan-code verify-on-right-base; debugger-deep
  reproduce-on-right-base.
- session-continuity iter (this commit): context-layer — living
  `context.md` per item (ask, where-it-stands, bugs, MR rollup,
  test&connect with "already documented → pointer / found this
  session → inline", given/inputs, start-here; every run updates
  before close) + `work/index.md` entry point + `_shared/`
  fixed-name cross-item files (db-connections, environments,
  test-recipes, repo-quirks; new topic = ruling) + append-vs-
  curated file-class rule (NN collision check). Mirror clause in
  11 run-creating skills; exempt: mr-description, test-steps,
  plan-researcher, novel-*, genral, council, scout, ponytail.
  unbenched.
- work-layout v2 iter (this commit): compact — context.md +
  comments.md + mrs.md + plan-pointer files MERGED into one
  `manifest.md` card (written-once header + living sections:
  where-it-stands, bugs, MRs ledger, test&connect, given, runs
  index, comments); runs are ONE file `runs/NN-<skill>.md`
  (header first, report appended; dir form only when extra
  artifacts ship); `_shared/` files → index.md sections that
  split on demand (~50 lines). Item files 5→1, run files 2→1.
  unbenched.
- falsification-stance iter (this commit): the verify→falsify flip +
  the ask rung. coder: Iron Law gains "verification = attempted
  falsification", new check 5b (at-risk use-case list — every workflow
  that works today gets a constructed break-attempt, not a demo),
  check 6 becomes probe→ask→assume (requester-knowable prod facts are
  asked in chat; `assumed` is last resort, an answer grades executed),
  done-gate + anti-rat + red-flag rows. reviewer: standing rules 8
  (ask before assume) + 9 (verify by attempting to break — a zone with
  no break-attempt is unfinished), Pass 2c at-risk use-case list as
  the review's spine, operative items; hunts.md S-0 produces the
  at-risk list, B-1 "verify" defined as break-attempt; verify.md
  unasked-assumed = finding. plan-code: S4/S7 ask-before-assume
  bullet, S6 per-slice break-risk list (executor/coder's downstream
  break targets; none named = unexamined or say-why), artifact
  sections + anti-rat + red-flag rows. Driver: live-run complaint —
  all three proved-safe instead of hunting where it breaks, and
  ledgered prod assumptions instead of asking. unbenched.
- falsification-stance mirrors (this commit): executor + reconciler
  get the twin clauses — executor: `met` on preservation/prohibition
  rows = break-attempt survived; plans' S6 break-risk entries become
  `derived:` ledger rows; ask-before-split bullet (facts asked,
  rulings still ruled); prohibitions checked by violating input;
  assumption-register + anti-rat + red-flag rows. reconciler:
  prohibition rows = break-attempts (clean read caps at `traced`),
  ask-before-assume in grading + register + anti-rat. unbenched.
- tester-skill plan + canon (this commit): plan-skill run 01 —
  verdict ship thin `tester` (test authorship is the unowned
  surface; committed artifact = e2e-tests only, in-repo tests =
  scratch). New corpus domain `testing/test-design.md` — Myers
  inverted goal + confirm-bias trap, Whittaker fault model (4
  capabilities + environment-as-user), mutation/kill discipline +
  coverage-as-negative-indicator, Beck seen-red, partitions +
  boundaries, property-oracle patterns, Bach charters, level
  selection, smells, suite-vs-use-case audit. Design: T0–T5 flow
  (orient at-risk list → COVERAGE.md routing → case matrix →
  author → prove seen-red → coverage-vs-use-cases report), Iron
  Law "no test without a named kill and a seen-red run", guards
  (tests never in service MR, local-only harness, ask rung).
  Bench: seeded-bug kill check + stub e2e tree + routing fixture;
  flip condition = coder-as-is ties → skill dies. Build is
  downstream (slice 2); mirrors priced (coder commit-gate,
  reviewer blind-spot handoff, executor test-obligation row).
  unbenched — plan, not yet a skill.
- tester built (this commit): `tester/SKILL.md` shipped per run-01
  plan — fearful-tester stance (assume errors exist; Myers confirm-
  bias trap as named failure mode), Iron Law "no test without a
  named kill and a seen-red run", T0–T5 (at-risk list →
  COVERAGE.md routing incl. ⚠️/⏸️/❌ states → corpus-driven case
  matrix → house-style authoring → green+red proof → coverage-vs-
  use-cases report), verified-kill/unverified-oracle labels, e2e
  conventions read-at-run-time (helpers.ts, peers.js fault sinks,
  seed/, coverage.mjs regen). Guards: tests never in service MR,
  local-only harness, ask rung. Mirrors: coder done-gate (tests
  never ship service MRs + tester boundary), reviewer operative
  blind-spot handoff + boundary, executor covered-by-test
  obligation row + boundary, test-steps + reconciler boundary
  rows, AGENTS table. unbenched — routing + kill-check fixtures
  still owed per the plan.
- miss-shapes canon + harvest loop (`4570dc6`): shared miss-shape
  table `skill-design/miss-shapes.md` (10 rows — removed-read,
  speculative-read, absent-as-fact, payload-arithmetic,
  new-external-call, unconditional-release, same-sink-writers,
  named-risk-bait, entity-sibling-fields, empty-input-write; each
  mapped to a postmortem) cited at every at-risk enumeration —
  coder 5b, reviewer hunts.md S-0 + standing rule 10 (named risk
  ends traced→decision), tester T0, plan-code S6, executor P0.
  Harvest loop: `postmortems/INDEX.md` clause-candidate ledger
  (miss-class → candidate → owner → state; 2 ENGG-3489 pendings
  remain tracked), global postmortem rule gains the harvest duty,
  authoring §7 documents the ledger. U1 resolved: reviewer skill
  never ran on !901/!108 combined diffs → convention Git&MR row 7
  (reviewer pass on the final combined diff). Canon
  `skill-design/rule-adherence.md` (find-vs-fix asymmetry,
  conditional<prescriptive, enforcement>post-hoc>prose, terminal
  constraints −50%, 5–9 checklist bound). Bench fixture
  `items/miss-shapes/` — 8 landmines + decoy, probe-verified.
  unbenched — the wave is next.
- speed iter (this commit): overhead-only pass on the engineering
  family (user constraint: keep every mandated check, cut duplicated
  reads/prose). Three mechanisms, no check removed: (1) shared
  at-risk use-case list — `work/<item>/at-risk.md` built once by the
  first of coder-5b/reviewer-S-0/tester-T0 that needs it, extended
  not rebuilt downstream (convention layout gains the file); the
  break-attempt/case per entry stays owed per skill. (2) session-
  cache clauses on mandated canon reads (miss-shapes, test-design,
  implementation-planning, visual-principles, fundamentals,
  authoring-and-evals, explanation/*) — skip the read if already in
  context. (3) prose compression ~4% skill-file mass: Run-artifacts
  + close boilerplate tightened across 13 skills, reviewer operative
  list 30→9 grouped items (canon 5–9 bound). ~190 lines net. Bodies
  left dense — every clause traces to a postmortem. unbenched —
  wall-clock claim unverified; est. 15–25% on multi-skill pipelines,
  NOT 2x (the 2x lever is size-proportional rigor, declined).
- explain deleted + plain-English close mandate (this commit):
  user call — `explain` skill removed (versioned + live); boundary
  refs cleaned in novel-sketcher/writer/planner (all three copies),
  convention scope/table/close, AGENTS table. Corpus
  `explanation/report-craft.md` survives — council + scout still
  cite it for close rules; `reader-cognition.md` now orphaned
  (no consumer — plan-researcher may prune). Close mandate
  unified family-wide: "Plain English only — a non-technical
  reader must be able to follow it: everyday words, no jargon
  (unavoidable term → one-line plain explanation on first use),
  short sentences, bullets, file/code refs as links" — upfront in
  the 12 engineering closes + council/scout strengthened; tails
  compressed to one paragraph (flow coverage + named assumptions +
  per-skill stay-exact items + reader-decides line). Six blocks
  and all payload specs unchanged. unbenched.
- skill-health iter (this commit): audit-driven slimming + hardening.
  Shared canon `agent-ops/run-and-report.md` (work convention +
  Git&MR workflow + evidence grades + assumption register + REVISED
  5-block action-first close — bottom line → your move → what got
  done → what's not certain → details — per user report that the
  six-block close was unclear/too big; shape per corpus
  explanation/output-styles.md i-have-adhd mechanism→rule map)
  extracted from 14 SKILL.md files: ~645 lines boilerplate → ~180
  pointer+deltas lines, net −466. coder gains Phase-2 hardening pass
  (canon `code/write-time-hardening.md`: failure surface, efficiency
  smells, comment format, 6-months findability test) + blast-radius
  proportionality clause ("named, never silent"); executor gains the
  ceremony-scales twin. Corpus gains `code/write-time-hardening.md`
  (Ousterhout/Nygard/Google small-CLs+pyguide fetched) and
  `explanation/output-styles.md` (i-have-adhd + caveman fetched).
  genral/mr-description/test-steps keep own contracts; novel-*
  untouched. unbenched — wall-clock still unverified.
- noter iter (this commit): `executor` DELETED → `noter` — slim
  standalone companion (~160 lines): global memory store
  `~/.config/devin/memory/` (index.md active-scan layer +
  month-sharded notes/ + open-loops.md), 4-edge relational model
  (relates_to/part_of/supersedes/provenance), two update verbs
  (refresh-in-place vs supersede), selectivity gate, session
  flush, done-needs-evidence-line todos. Market anchors fetched:
  engram, session-memory, mnemo, claude-mem, basic-memory,
  context-handoff. Reference sweep: ~30 executor mentions across
  13 skill files + scout aux rewritten to coder/reconciler;
  run-and-report artifact row + miss-shapes owner cells +
  implementation-planning output line updated; gaps.md
  2026-11-28 agent-memory entry RESOLVED. Accepted tradeoff:
  spec-scale forward tracking drops to todo granularity +
  reconciler audits (flip condition in work/executor-slim plan).
  Live executor moved to /tmp/executor-skill-backup-20261205/.
  unbenched — fixtures owed.
- plan-verify-mode plan (this commit): plan-skill run 01 on the
  ask "should plan skills also verify/test/brainstorm a plan" —
  verdict verify-mode in place: plan-artifact becomes a legal
  input to the four plan skills; audit spine (re-grade the plan's
  claims vs live repo, re-attempt S6 break-risks, done-evidence
  oracle check, requirement→slice re-check vs manifest ask) →
  `audit.md` + verdict sound/mend-here/stale-replan; re-plan only
  on stale verdict as next run. brainstorm CUT — owned by S5
  diverge-then-converge; test folded into audit break-attempts
  (execution dry-run stays downstream). Anchor: spec-kit named
  gates (T0). Neighbors boundary-noted: reviewer (diffs ≠ plan
  docs), reconciler (coverage ≠ soundness). Bench owed: F1–F4
  fixtures (stale/sound/partial/wrong-input) + routing set,
  control pilot first; flip condition = plan-code as-is ties →
  mode collapses to description + intake clauses. Gap logged:
  post-hoc plan-artifact audit canon. unbenched — plan, not yet
  a skill change.
- plan-verify-mode built (this commit): plan-as-input audit mode
  shipped ×4 plan skills per run-01 plan + user lazy-load
  constraint ("not loaded everytime — on requirement only, when
  asked against a plan, not a ticket") — companion
  `audit-mode.md` per skill carries the A0–A5 audit spine
  (re-grade the plan's claims vs live repo, re-attempt S6
  break-risks, done-evidence oracle check, requirement→slice
  re-check vs manifest ask) + verdict contract
  (sound/mend-here/stale-replan → runs/NN-*/audit.md); SKILL.md
  gains only a ~10-line predicate block (input-is-plan → load
  audit-mode.md; ticket/ask → inert) + description triggers
  (re-measured ≤1024) + run-artifacts delta + boundary bullet.
  Neighbors: reviewer + reconciler boundary rows (diffs ≠ plan
  docs; coverage ≠ soundness). Mirrors synced + diff-verified.
  unbenched — bench owed per plan (F1–F4 fixtures + routing
  set, control pilot first; flip = as-is arm ties → collapse
  to clauses).

## Working conventions

- Commit messages: terse, lowercase, colon-separated, no AI
  attribution — match `git log`.
- Honest scoring over flattering: report what the arms actually did,
  including the ones that beat the skill.
- Every claim about a skill's behavior gets a bench number or an
  "unverified" tag — same evidence bar the skills impose.
- Every skill ends with a plain-language close — the contract lives
  ONCE at `~/.config/devin/research/agent-ops/run-and-report.md` §9
  (five blocks, action-first; skills cite it, they don't copy it);
  numbered-rule variants remain in genral / mr-description /
  test-steps. Keep it when editing.
