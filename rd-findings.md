# Phase 0 — R&D: how review agents actually fail

Research synthesis for the `review` skill. Three streams: LLM-review failure
evidence, market-tool teardown, human/security review doctrine. Every design
decision in `design.md` cites a row here.

The operating frame comes from `review-points.md`: *review is not verification
— it is hunting the conditions where the change produces a wrong result, a
silent failure, or a load that breaks.* The research below supplies the
measured reasons reviewers (human and LLM) fail to do that.

## A. Failure modes (FM-#) — with evidence

| ID | Failure mode | What it looks like | Evidence |
|----|--------------|--------------------|----------|
| FM-1 | **Diff-only blindness** — reviewing the patch, not the system | Verdict formed from hunks alone; callers, configs, consumers, and data shapes never opened. | Best review agent catches 71.9% of bugs top-5 but collapses on "non-local reasoning" bugs and proprietary repos needing project context (CRBugBench, arXiv:2610.13668). 51.34% of bugs that escaped *human* review were semantic/context bugs (SmartSHARK, arXiv:2205.09428). Chromium case-control: defects needing more than a few lines of context, more directories, or more file history escape disproportionately (arXiv:2102.06909). |
| FM-2 | **Severity flattening / noise flood** | Nitpick torrent buries the one real finding; users tune out everything. | 56.3% of CodeRabbit comments rejected in the wild, 43.3% of rejections are false positives (arXiv:2607.03316). 12/13 review agents average <60% actionable signal (arXiv:2604.03196). Lychee audit: even the best-regarded tool is ~1/3 waste (21% nitpicks, 15% useless). Google Tricorder: analyzers shown at review time die above ~10% effective false-positive rate. Behavioral cliff: >30% FP → suspicion, >50% → dismissal (postil.dev). |
| FM-3 | **Hallucinated faults** | Plausible-sounding defects that don't exist; file/line cited, mechanism absent. | LLMs "frequently misclassify correct code as non-compliant" — conformance recall only 52–78% (arXiv:2508.12358). Correct code gets "fixed" into incorrect up to 24.8% of the time (arXiv:2505.20206). CodeRabbit admits writing "layers of sanity checks" against fabrication. Elaborate explain-and-fix prompts *raise* misjudgment rates. |
| FM-4 | **Checklist rubber-stamping / instruction decay** | Long checklists answered from surface cues; rules dilute as count/context grows. | Perfect instruction-following collapses to 0 by ~80 simultaneous rules, all models (VeyraBench, arXiv:2607.19257). Fixed generic checklists contribute little; instance-specific generated checklists drive the gains (TICK arXiv:2410.03608; "A Checklist Is Not a Simplification"). Rubric *content* swings pass rate 2%→100% (arXiv:2610.24971). Evaluator LLMs miss >50% of injected degradations (FBI, EMNLP'24). Lost-in-the-middle: mid-context instructions degrade; repeating instructions before the task recovers ≥85% (arXiv:2506.00069). Hard-to-easy ordering beats easy-to-hard (arXiv:2502.17204). |
| FM-5 | **Mechanism, not purpose** — verifies code does what it says, not that what it says is needed | Patch internally coherent but solves the wrong problem, or half the problem. | Requirement conformance is the weakest measured capability (52–78% RCRR). Removing stated intent from review degrades regression/correction up to 22.9pp (arXiv:2505.20206). Largest defect class in agent output is *omission* — a missing branch/check — "hard to catch by inspection" (Berkeley Groundability paper). |
| FM-6 | **Deletion blindness** — attention on added lines; removed guards slip through | A `nil` check, retry bound, or warning→error flip is deleted in a "cleanup" and nobody asks what it was for. | Reviewers audit deletions "rarely with the same rigor" as additions (Bacchelli & Bird ICSE'13 synthesis via Gauntlet). ~30% of real bug patches are additions-only (Defects4J) — deletion-removals are the symmetric escape. Refactorings involved in ~half of failed test cases while only 22% regression-covered (ICSM'12 RefRT). Knight Capital: reused flag + 7/8 deploy coverage = $440M/45min. |
| FM-7 | **Anchor bias** — inheriting the diff's self-description | Commit message "refactor" or "fix" accepted; content never audited against framing. | Framing a change "bug-free" cut vuln detection 16–93%; adversarial PR metadata succeeded 35% (one-shot) to 88–97% (agentic) (arXiv:2603.18740). Smell-detection decision flips up to 72% under misleading framing (arXiv:2607.10411). Mechanistic: models encode "this is wrong" and agree anyway (arXiv:2604.19117). Debiasing via metadata redaction + evidence-first ordering restores detection. |
| FM-8 | **Class-selective blindness** — systematic misses on env/config, concurrency, data-dependent, silent-failure, scale | The diff is fine on the dev box; wrong under prod's config, data, timing, or load. | Concurrency catch ranges 11%→94% *by model* (CodePanel) — class coverage is not uniform. Config = 4.28% and concurrency = 4.28% of escaped human-review bugs (SmartSHARK). Soft-branch/ "feature does nothing in prod" analysis: fails only where the row/grant/flag is absent — invisible to local repro (backthread.dev). Cloudflare 2019: cost-unbounded regex passed all correctness tests; nothing measured cost. |
| FM-9 | **Context dilution** — more tokens ≠ more attention | Stuffing the repo into the prompt degrades the review. | Adding file context *monotonically degraded* all 8 models (diff-only beat diff+file beat full-context; contextual-issue detection fell 22%→10%) — SWE-PRBench, arXiv:2603.26130. Anthropic's context-engineering framing: smallest high-signal token set wins. Fix is *retrieved/targeted* context (agentic search), not concatenation (Greptile v3 +256% claim corroborates the direction). |
| FM-10 | **Self-review trust** — the hand that wrote judges the work | Reviewer confirms its own assumptions; misreads the task the same way twice. | Intrinsic self-correction *degrades* reasoning without external feedback; debate ≈ self-consistency at matched compute (Huang et al. ICLR'24). Gains come from independent errors (41.2% Jaccard overlap across models → union coverage, arXiv:2610.01471) and external evidence (tests/execution: Berkeley Groundability — evidence availability, not reviewer size, predicts catch rate). Every production tool separates generation from verification (Cubic filtering −51% FP; Sentry, CodeRabbit, Uber verify passes). |
| FM-11 | **No blast-radius bound** — scope of review unstated, neighbor paths unverified | Everything "looks fine" because nothing was declared out of bounds; the unchanged neighbor that actually broke is never read. | review-points.md makes out-of-scope a written contract + ≥1 neighbor-path check. Postmortem pattern: shared-helper fix "for caller A" broke caller B, approved in under a minute without opening the other call site (dev.to composite). Two-thirds of rollout incidents would've been caught at a smaller ramp — global metrics masked per-cohort regression (firetiger). |
| FM-12 | **Steady-state blindness** — transitions tested, stasis not | "becomes deleted" works; "remains deleted" silently re-fires on every re-run. | review-points.md: logic reading stored state fires on rows that never change state; idempotence is a stasis property. Strangler/expand-contract doctrine: "unchanged" must be a tested claim, not a hope (Fowler ParallelChange; strangler-fig parity gates). |

## B. Countermeasure menu (CM-#) — evidence-backed

| ID | Countermeasure | Kills | Backing |
|----|----------------|-------|---------|
| CM-1 | **Change-surface map first**: entry points, callers census of every touched symbol, data flows in/out, trust-boundary crossings — targeted reads, never repo-stuffing | FM-1, FM-9 | Greptile v3 agentic loop; SWE-PRBench (targeted > concatenated); threat-model enumeration doctrine |
| CM-2 | **Parity table**: list every behavior of the old path incl. ugly ones — same / different / gone; each non-"same" must be a decision | FM-6, FM-5 | review-points.md core; Hyrum's Law (implicit interface incl. ordering, error text, timing); deletion-asymmetry evidence |
| CM-3 | **Scenario matrix with hypotheses**: generated per-diff from the surface map — boundary ±1, empty/null/malformed, scale, partial failure, lifecycle transitions, steady-state, case/encoding — each row predicts the break | FM-8, FM-12 | review-points.md; BVA/state-transition/property-based testing doctrine; "instance-specific checklists > fixed" evidence |
| CM-4 | **Silence map**: every catch/log-continue/fallback/default/`??` gets named failure + resulting state + who notices + how fast | FM-8 | review-points.md; soft-branch analysis (backthread.dev); error-handling red-flag list; fail-open-must-be-chosen doctrine |
| CM-5 | **Conditions read**: open the actual config/env/flags/defaults/serialization/driver — never judge against assumed defaults | FM-8 | review-points.md "environment is part of the change"; soft-branch environment-shapedness |
| CM-6 | **Fence pass on every deletion**: weird code encodes forgotten constraints — blame/history/comments/tests/callers before approving removal | FM-6 | Chesterton's fence; Knight Capital; refactor-regression stats |
| CM-7 | **Blast-radius contract**: in-scope AND out-of-scope named in writing; ≥1 excluded neighbor path verified unchanged; callers census for shared code | FM-11 | review-points.md; blast-radius SRE doctrine (radius ≠ probability); shared-helper postmortem |
| CM-8 | **Purpose check + second signal**: does the real downstream effect still arrive — not merely "no errors"; one metric can lie | FM-5 | review-points.md; observability "presence-of-success vs absence-of-failure" doctrine |
| CM-9 | **Steady-state rows in the matrix**: the thing that *stays* in its end state must stay quiet on re-run | FM-12 | review-points.md |
| CM-10 | **The 2am revert test**: is it revertible, is the off-path tested, does detection exist, does revert need the author, does damage grow while unreverted | FM-11, FM-8 | AWS Well-Architected OPS06-BP01; rollback-timebox doctrine; "boring rollback" bar |
| CM-11 | **Find → Verify → Rank → Post pipeline**: generation and judgment are separate passes; every candidate finding re-derived against code before it may be reported | FM-3, FM-2, FM-10 | Claude Code Review (4-stage, <1% incorrect-mark rate); Cubic filtering (−51% FP); PR-Agent self-reflection scoring; Fix-guided Verification Filter |
| CM-12 | **Severity × confidence ranking with hard cap and allowed silence**: ranked findings only; a clean verdict is a valid output | FM-2 | DevReview cap-8 rationale; Copilot posts nothing on 29% of reviews; Tricorder <10% effective-FP budget; confidence-gated publishing (Claude ≥80) |
| CM-13 | **Evidence contract**: every finding carries file:line, the concrete failing input/situation, the mechanism of the break, and fix direction — "no case, no finding" | FM-3 | Inline-suggestion+evidence is the strongest resolution predictor (arXiv:2607.21997); ponytail skills already enforce this locally |
| CM-14 | **Untrusted metadata**: description/ticket read for intent reconstruction, then audited *against* the diff — never inherited as truth | FM-7, FM-5 | Anchor-bias study (redaction restores detection); PR-Agent treats PR text as untrusted data |
| CM-15 | **Size-adaptive depth**: diff size gates the review shape — small = full hunt; large = hotspot map + declared-skip list | FM-1, FM-9 | Google navigate guide (main file first, showstoppers early); SmartBear attention-budget data; ponytail-audit "go deep where a mistake costs most" |
| CM-16 | **Execute when the environment allows**: run the tests, run the repro, diff behavior — degrade gracefully to reasoning when it can't | FM-3, FM-8 | Greptile TREX; Copilot shell tools; Fix-guided Verification; Groundability (evidence > model size) |
| CM-17 | **Checklist discipline**: short standing set; evidence demanded per item, not yes/no; hardest-first order; operative rules restated at top AND right before output | FM-4 | VeyraBench 80-rule cliff; checklist-null result; lost-in-the-middle + recency-recovery findings; WHO/aviation "killer items only" practice |
| CM-18 | **Intent reconstruction**: re-derive what the change is *for* (description → ticket → code shape → callers) then check the code matches the intent, not just compiles | FM-5 | +22.9pp causal effect of feeding intent (arXiv:2505.20206); Google "does this CL do what the developer intended"; omission-is-largest-class finding |
| CM-19 | **Bug-class dispatch**: after the surface map, pick which hunts are armed for THIS change (concurrency only where shared state, config only where env-dependent…) — and say what was disarmed | FM-8, FM-4 | CRBugBench dispatch guidance; per-class model variance; Cubic/Qodo specialist agents; keeps checklist short per CM-17 |
| CM-20 | **Learning surface**: a per-repo config for project arms/waivers so a dismissed finding class becomes a permanent rule, not a repeated comment | FM-2 | Convergent industry pattern: Bugbot learned rules, Semgrep Memories, CodeRabbit Learnings — comment-level tuning is the state of the art; outcome-level learning is open whitespace |

## C. Doctrine worth stealing (human-review research)

1. **Human review is not a bug-finder; aim bug-hunts where humans are weak.**
   ~15% of review comments are defect-related, ~75% of found "defects" are
   evolvability issues (Mäntylä & Lassenius; MSR/Bird "code reviews do not
   find bugs"). Humans catch readability/design/small slips; they miss deep
   functional, environment-dependent, and cross-caller effects. The skill's
   compute belongs on the seams humans empirically miss — which is exactly
   where review-points aims (parity, silence, conditions, stasis).
2. **Google navigate order**: description → broad "should this exist" → main
   file → satellites; report showstoppers immediately without finishing the
   pass. Keep — it becomes the skill's pass ordering.
3. **Google "test the purpose"**: "does this CL do what the developer
   intended" — intent re-derived then checked, not compiled → CM-18.
4. **Attention budgets**: >400 LOC reviews degrade sharply; the skill must
   declare its read-scope on large diffs rather than pretend full coverage
   (CM-15).
5. **HAZOP guidewords as a deviation engine**: per changed step — No/More/
   Less/Part-of/Reverse/Other-than/Early/Late — catches omission + ordering
   that input-partition thinking misses (feeds CM-3).
6. **Corrected-STRIDE table** (agent C's synthesis, adopted): wrong-on-input,
   wrong-on-state, wrong-on-timing, wrong-on-environment, wrong-on-scale,
   silent-wrongness, wrong-on-parity, wrong-on-scope — applied element-by-
   element to the change-surface map, not brainstormed.
7. **Presence-vs-absence observability**: "task that runs but fails silently
   is worse than one that doesn't run" — a change whose failure mode is
   absence-of-output needs an absence-detector (feeds CM-8).

## D. Design constraints carried into Phase 2

- **Token budget is a review-quality variable** (FM-9): the skill's architecture
  must be progressive — SKILL.md small; hunts in referenced files loaded on
  dispatch; targeted reads only. This is also Anthropic's stated skill-design
  guidance (<500-line body, references by domain, description carries triggers).
- **Verification and generation must be different passes** (FM-3/10/11): the
  skill's output stage re-derives each finding before it may be reported;
  where subagents are available, verification is a fresh-eyes pass.
- **Noise is an existential constraint, not a style preference** (FM-2):
  severity×confidence ranking, hard cap, allowed silence, and a per-finding
  evidence bar are load-bearing — a review that's ~1/3 waste gets ignored
  even when it finds the real bug.
- **Instructions live at the edges** (FM-4): standing rules short and
  hardest-first at the top of SKILL.md; the operative checklist restated
  immediately before the output contract.
- **Every hunt either fires or is disarmed in writing** (FM-11 + arming-table
  pattern from chapter-gate): "not applicable because <reason>" beats a hunt
  silently skipped.
