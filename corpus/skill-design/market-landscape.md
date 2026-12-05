---
name: market-landscape
domain: skill-design
description: Competitive landscape of public agent skills (Oct 2025–Dec 2026) — top market references per skill domain, what to copy, what to reject, honest ceilings. Companion to authoring-and-evals.md (how to write) — this file is who else writes and what they do better.
sources:
  - { ref: "github.com/ComposioHQ/awesome-claude-skills", tier: T1, date: 2026-12-05, note: "81k★, 1000+ skills index" }
  - { ref: "github.com/VoltAgent/awesome-agent-skills", tier: T1, date: 2026-12-05, note: "37k★, real-team skills incl. Trail of Bits, Vercel, Sentry, Anthropic" }
  - { ref: "github.com/nodegenie/awesome-agent-skills + usethisskill.com", tier: T1, date: 2026-12-05, note: "2043 skills indexed from 45 repos, license-scanned" }
  - { ref: "github.com/obra/superpowers", tier: T0, date: 2026-12-05, note: "15-skill methodology suite; fetched systematic-debugging, test-driven-development, writing-plans, writing-skills, verification-before-completion in full" }
  - { ref: "github.com/okgrit/done-is-a-claim", tier: T0, date: 2026-12-05, note: "15-skill evidence-discipline suite; fetched checking-delivery, resuming-work, implementing-with-tests, reviewing-changes in full" }
  - { ref: "github.com/trailofbits/skills", tier: T0, date: 2026-12-05, note: "97 security-engineering skills; fetched differential-review in full; enumerated full tree" }
  - { ref: "github.com/github/spec-kit", tier: T0, date: 2026-12-05, note: "GitHub's SDD toolkit — command pipeline + quality gates; docs fetched" }
  - { ref: "github.com/nextlevelbuilder/ui-ux-pro-max-skill", tier: T1, date: 2026-12-05, note: "data-driven UI canon; SKILL.md + README fetched" }
  - { ref: "github.com/google-gemini/demolab skills/deep-research", tier: T1, date: 2026-12-05, note: "Gemini's official deep-research skill" }
  - { ref: "github.com/webcpu/deep-research-skill", tier: T1, date: 2026-12-05, note: "persistent-playbook research skill, update/create modes" }
  - { ref: "github.com/dandaka/skills deep-research", tier: T1, date: 2026-12-05, note: "standard/deep modes, adversarial validation, citation discipline" }
  - { ref: "github.com/howells/fiction", tier: T1, date: 2026-12-05, note: "17-command fiction pipeline — closest full-market analog to novel-*" }
  - { ref: "github.com/rhavekost/author-toolkit fiction-workshop", tier: T1, date: 2026-12-05, note: "story bible + session notes + unresolved-questions surfacing" }
  - { ref: "github.com/forsonny/crucible-writer", tier: T1, date: 2026-12-05, note: "outline-is-law, context-window discipline, save-everything" }
  - { ref: "github.com/0plus1/fiction-workbench", tier: T1, date: 2026-12-05, note: "bible/+manuscript layout, seal-mode handoff" }
  - { ref: "github.com/microsoft/apm pr-description-skill", tier: T0, date: 2026-12-05, note: "anchored WHY-claims, activation contract, per-section output rules" }
  - { ref: "github.com/heliohq/ship arch-design", tier: T1, date: 2026-12-05, note: "self-interview lenses, prove-wrong standard, recorded lens-skips" }
  - { ref: "github.com/anthropics/knowledge-work-plugins system-design", tier: T0, date: 2026-12-05, note: "Anthropic's official system-design skill" }
  - { ref: "github.com/sethgammon/citadel architect", tier: T1, date: 2026-12-05, note: "greenfield/feature mode detection, phase-0 baseline" }
  - { ref: "github.com/swingerman/disciplined-agentic-engineering", tier: T1, date: 2026-12-05, note: "checkpoint pipeline, human-decides gates" }
last-verified: 2026-12-05
coverage: "our 24 skills mapped to ~20 market refs across 11 domain clusters; deep-read 12 SKILL.mds; enumerated trailofbits (97) + done-is-a-claim (15) + superpowers (15) trees"
boundary: "Market = public GitHub skills/plugins, Oct 2025–Dec 2026. NOT covered: proprietary/internal skill systems (Cursor rulesets, Copilot .instructions, Windsurf workflows at scale), MCP-server-as-skill hybrids, non-English skill ecosystems, paid prompt marketplaces. 'Top' = stars/installs/real-team provenance, not measured quality — every ref here is pattern evidence, not a quality ranking. Novel-* market is thin — fiction skills exist but none match our pipeline depth; ceiling noted per-cluster."
---

# Market landscape — who else writes skills and what they do better

Method note: "10 top skills per domain" interpreted as top comparable
references per cluster — the market has ~2,000 public skills but they
cluster into ~11 domains matching ours. Deep-read = full SKILL.md
fetched and mined; enumerated = tree listed, names only.

## The meta-finding (read first)

**The market converged on our architecture independently.** Iron Law
caps, anti-rationalization tables, red-flag stop lists, evidence
grades, progressive disclosure, "done is a claim" — superpowers,
done-is-a-claim, and trailofbits all invented the same skeleton we
did, from different incident records. Validation, not embarrassment:
our differentiators are (a) bench fixtures with control arms —
NOBODY else publishes measured catch-rates; (b) the corpus canon
layer — most skills embed everything inline; (c) work/ run-artifact
convention — the market has no equivalent durable run trail.

Where they beat us: sharper epistemic vocabulary in places, cleaner
description discipline, data-driven canon (ui-ux-pro-max), and
honesty clauses we haven't written yet (below).

## Per-cluster map

### Code review — `reviewer`, `genral`(bench arm)

| Ref | What it is | Copy-worthy |
|---|---|---|
| trailofbits/differential-review | security-focused diff review, 6-phase + decision tree | **Risk-classify by content not size** ("Heartbleed was 2 lines"); escalation triggers table; adaptive depth SMALL/MEDIUM/LARGE; decision-tree loads deeper docs on demand |
| done-is-a-claim/reviewing-changes | acceptance-bound review loop | **Review-mode declaration** — state independent vs self-review, name the lost independence; "do not invent findings to fill a quota"; **verdict bound to resulting revision + input freshness**; "an initial review does not certify edits made afterward" |
| superpowers/requesting+receiving-code-review | review request/response pair | Severity-ranked findings; receiving-side: compare comment vs contract before implementing |
| tirth8205/code-review-graph | call-graph-aware review | Dependency-walk beyond the diff (we have caller census — same idea) |

Gaps in ours: no explicit review-mode line; verdict doesn't bind to
diff hash/revision; no "findings quota" honesty clause; risk-first
triage is implicit not tabled.

### Code writing — `coder`

| Ref | What it is | Copy-worthy |
|---|---|---|
| superpowers/test-driven-development | full TDD discipline | "Other tests means the project's suite, not just your file" — scope bounds deliverable, not verification; delete-code-before-test absolutism |
| done-is-a-claim/implementing-with-tests | behavior-boundary implementation | **False-red distinction**: "a missing import/fixture is a setup gap, not evidence of the defect"; "do not manufacture a red"; "prose-only edits don't need a failing test — don't invent ceremony"; evidence report = files+commands+exit statuses |
| superpowers/verification-before-completion | done-claim gate | **Claim→requires→not-sufficient table** (tests pass requires command output 0 failures; "should pass" insufficient); red flags include emotional states ("tired and wanting work over") |
| Grit-77 done-is-a-claim (whole suite) | evidence-claim family | checking-delivery state taxonomy: Prepared/Attempted/Acknowledged/Published/Consumer-checked/Unverified — finer than our written/verified/deployed |

Gaps in ours: our done-gate is prose, theirs is a lookup table;
false-red clause missing from tester/coder seen-red language;
delivery-state vocabulary could upgrade run-and-report tiers.

### Debugging — `debugger-deep`, `debugger-survey`

| Ref | What it is | Copy-worthy |
|---|---|---|
| superpowers/systematic-debugging | 4-phase root-cause | Phase-2 pattern analysis (find working examples, diff EVERY difference); "partner's signals you're doing it wrong" (human-redirect phrase list); "95% of 'no root cause' is incomplete investigation"; 3-fail → question architecture (we have this) |
| trailofbits/regression-hunt + audit-context-building | regression hunting suite | prepare→hunt→reproduce→adjudicate→report→replay pipeline; variant-neighborhood analysis |

Gaps in ours: debugger-deep lacks the "working-example diff" phase
explicitly; no human-redirect signal list (our ask-rung partially
covers); survey could borrow hunt→reproduce→adjudicate staging.

### Testing — `tester`, `test-steps`

| Ref | What it is | Copy-worthy |
|---|---|---|
| trailofbits/testing-handbook-skills (17 skills) | fuzzing/mutation/coverage canon | mutation-testing skill = our kill-ledger idea productized; harness-writing, fuzzing-dictionary, wycheproof (crypto edge vectors) |
| trailofbits/property-based-testing | property oracles | generators + shrink + oracle separation (our test-design.md has the pattern — they have the tooling depth) |
| done-is-a-claim/implementing-with-tests | (above) | false-red + evidence report format |
| microsoft playwright skills | browser automation | test-steps could cite playwright-cli conventions |

Gaps in ours: tester is strong on philosophy; market has tooling
depth (fuzzing, mutation, property frameworks) we don't — noted as
capability gap not prompt gap.

### Planning — `plan-code`, `plan-system`, `plan-ui`, `plan-skill`

| Ref | What it is | Copy-worthy |
|---|---|---|
| github/spec-kit | SDD pipeline: constitution→specify→clarify→plan→checklist→tasks→analyze→implement→converge | **Quality gates as named stages** (clarify = ambiguity gate, checklist = coverage gate, analyze = consistency gate, converge = final audit); constitution = persistent project principles file |
| superpowers/writing-plans | plan doc format | **Review Focus section** — 5 input classes spec implies but no task tests ("spec is a vision doc; silence is not permission"); Interfaces blocks (Consumes/Produces exact signatures); "a plan longer than the code has written the code"; self-review checklist incl. proportion check |
| heliohq/ship arch-design | architecture self-interview | **Lenses in dependency order** — "an answer stacked on unresolved dependency is a guess"; prove-wrong standard (named numbers, named failure behaviors — "virtue words are filler"); **recorded lens-skips** ("skipping is a judgment call you record, never silent") |
| anthropics system-design | official arch skill | requirements→HLD→deep-dive→scale→trade-offs skeleton; "always identify what you'd revisit as the system grows" |
| sethgammon/citadel architect | PRD→architecture | greenfield/feature mode detection; **phase-0 baseline** records current typecheck/test state before changes; risk register defaults include regression |
| ui-ux-pro-max | data-driven UI canon | **Local searchable data** (80 styles, 194 palettes, 141 guidelines) + priority-ordered rule table + decision-tree to references/; skip-conditions explicit ("skip for pure backend — unless it changes how something looks/moves") |
| superpowers/writing-skills | skill-authoring via TDD | **description = when-to-use ONLY, never workflow summary** ("an agent that reads a workflow summary follows it instead of reading the skill"); **match-form-to-failure table** (rule-skip→prohibition+rats; output-shape→positive recipe; omission→REQUIRED field; conditional→keyed predicate); baseline-scenario-before-writing = our control arm |

Gaps in ours: plan-code has break-risk + revert path (strong) but no
Review-Focus-style uncovered-inputs section; plan-system lacks the
prove-wrong standard phrasing and dependency-ordered interview;
plan-ui is prose-canon where market went data-driven (bigger
architectural option, not a clause); authoring-and-evals lacks the
form-to-failure taxonomy.

### Research — `plan-researcher`

| Ref | What it is | Copy-worthy |
|---|---|---|
| google-gemini/demolab deep-research | Gemini official | 3-5 non-overlapping sub-questions cap; per-agent budget (8-12 searches); "return partial verified findings + gaps when budget hits, don't loop"; cancel stalled stragglers |
| webcpu/deep-research-skill | persistent playbook | **update-vs-create modes** — existing playbook gets angle-differentiated refresh agents vs captured-date; facets adapt to topic |
| dandaka/skills deep-research | standard/deep modes | UNION merge across agents; **adversarial validation pass**; citation "[N] next to the claim, not end of paragraph" |
| panando/deep-research | sub-question decomposer | 3-7 sub-questions; counter-evidence verification before report |

Gaps in ours: plan-researcher writes durable canon (different
product than one-off reports) but lacks: sub-question cap, per-agent
budget, straggler-cancel rule, counter-evidence pass, citation
placement rule.

### Decisions — `council`, `scout`

Market finding: **no comparable skills exist.** Multi-agent debate
systems (MetaGPT, ChatDev, AgentVerse, society-of-mind papers) are
architectures, not skills. Collections have "decision" skills only
as thin checklists. Our council (intake→briefs→seats→verdict) and
scout (criteria×candidates matrix) are ahead of the skill market;
their canon should keep citing psychology/decision literature
(diagnostician/actuary/base-rate seats already do). Ceiling: honest
"nobody solved this at skill level" — borrow from the systems
literature if revisiting.

### Memory/notes — `noter`

Covered in run-01/02 research: engram, session-memory, mnemo,
claude-mem, basic-memory, context-handoff — all fetched. New add:
**done-is-a-claim/resuming-work** — checkpoint-receive protocol:
verify cited artifacts support recorded steps, ownership check
before overlapping writes, "a chat summary does not identify the
intended checkout", read-back-after-write ("a stop operation can
replace fields written earlier"). Copy-worthy for noter retrieval +
flush sections.

### MR/docs — `mr-description`, `test-steps`

| Ref | What it is | Copy-worthy |
|---|---|---|
| microsoft/apm pr-description-skill | anchored PR bodies | **Activation contract** — orchestrator MUST gather inputs first, skill MUST NOT invent facts; every WHY-claim needs verbatim quote anchor; per-section numbered rules; scenario-evidence rubric maps promises→tests |
| tokenise pr-description | minimal PR skill | **Dynamic context injection** (`!`git log`` pre-runs so model can't skip it) — platform-dependent (Claude Code syntax; our runtime may not support — verify before adopting) |
| aztec-packages updating-changelog | changelog discipline | categorize first (breaking/features/deprecations/config), draft→approve→edit |
| Notysoty pr-description-writer | generic PR writer | inference flagged for author verify; test-plan as reviewer-executable checklist |

Gaps in ours: mr-description has the evidence bar; market adds the
input-gathering contract (don't invent) + verbatim-anchor rule +
category-first changelog discipline.

### Fiction — `novel-*` (7 skills)

| Ref | What it is | Copy-worthy |
|---|---|---|
| howells/fiction | 17-command pipeline (new/go/plan/outline/character/review/critique/synopsis/next/status/reconcile/edit/language/notes/cover/naming/build) | closest full analog; command-per-stage granularity; reconcile command = our runner+planner audit |
| rhavekost/fiction-workshop | story bible workflow | **session-end note** (2-5 sentences: done/decisions/stopping-point); **surface unresolved questions at session start**; bible = source of truth updated immediately on foundation shifts |
| forsonny/crucible-writer | outline→prose drafter | **"The Outline is Law — never invent plot points; ASK the author"**; "context window is limited — load only what's needed for current scene"; save-everything |
| 0plus1/fiction-workbench | bible/+manuscript layout | **seal mode** — chapter summary + continuity notes + motifs + open threads (our handoff shape, independently invented); lint/edit/critique as separate modes |
| robskidmore/fiction-skills | interview-first fiction | "skills interview you, don't write your story; suggestions stay marked until accepted" |

Gaps in ours: our pipeline is deeper (phase maps, entity specs,
formula cards, cold-reader verify) — market validates the shape.
Copy-worthy: crucible's ask-don't-improvise for writer; workshop's
unresolved-questions surfacing for planner; seal-mode named output
for writer handoff.

### Baseline/bench — `genral`

Not a product skill — it's our review bench's control arm. No
market analog needed; market's closest is "senior-engineer prompt"
arms which our own bench already uses.

## Cross-cutting copy list (the actual deliverable for Phase B)

Ranked by leverage — each lands in canon or a skill, not vibes:

1. **Form-to-failure taxonomy** (superpowers/writing-skills) →
   authoring-and-evals.md: match guidance FORM to failure TYPE
   (rule-skip→prohibition+rats; shape→recipe; omission→REQUIRED
   field; conditional→predicate). This is a design-time table our
   canon lacks entirely.
2. **Description discipline** (same source): description = when-to-
   use only, never workflow summary. Audit all 24 descriptions for
   workflow leakage.
3. **Claim→requires→not-sufficient table** (verification-before-
   completion) → run-and-report.md evidence section or coder done-
   gate: upgrade prose tiers to a lookup table.
4. **Review-mode + verdict-binding + no-quota** (reviewing-changes)
   → reviewer close: state independent/self, bind verdict to diff
   id, "no findings ≠ unbounded".
5. **False-red distinction** (implementing-with-tests) → tester +
   coder: "setup gap ≠ baseline; don't manufacture red; prose-only
   edits skip the ceremony".
6. **Review Focus / uncovered-inputs section** (writing-plans) →
   plan-code S6: spec-implied inputs no task tests, most-likely-
   first.
7. **Prove-wrong standard + recorded lens-skips** (arch-design) →
   plan-system: named numbers/failure behaviors; skipped checks
   recorded with reason (we have named-never-silent — this sharpens it).
8. **Quality-gate stage names** (spec-kit) → plan-code: clarify/
   checklist/analyze/converge as named optional gates.
9. **Sub-question cap + per-agent budget + straggler-cancel +
   counter-evidence** (deep-research cluster) → plan-researcher.
10. **Activation contract + verbatim anchors** (apm pr-description)
    → mr-description: inputs gathered before writing; WHY claims
    quote source.
11. **Resuming-work protocol** (done-is-a-claim) → noter: verify
    cited artifacts before trusting checkpoint; ownership check;
    read-back-after-write.
12. **Ask-don't-improvise + unresolved-questions surfacing**
    (crucible/fiction-workshop) → novel-writer/planner.
13. **ui-ux-pro-max data-driven option** → plan-ui: evaluate local
    searchable canon vs prose — architectural decision, not a clause.
14. **Delivery-state taxonomy** (checking-delivery) → run-and-
    report: Prepared/Attempted/Acknowledged/Published/Consumer-
    checked for "sent/delivered" claims.

## Honest ceilings

- "Top 10 per skill" literally = ~240 refs; delivered ~20 deep +
  cluster enumeration. The awesome lists (1000-2000 skills) are
  mostly mass-generated filler — nodegenie index scans for
  anti-patterns; quality concentrates in the ~15 repos deep-read.
- Novel/council/scout markets are thin-to-nonexistent at skill
  level — our suite is the reference, not the student.
- ui-ux-pro-max's data-driven architecture is a different product
  shape (local DB + search script) — adopting it is a build
  decision for the user, not a prompt edit.
- Market skills are unbenched by our standard — every "copy" above
  is pattern evidence, and our own bench remains the only catch-
  rate-measured corpus. Copy the pattern, keep our evidence bar.
