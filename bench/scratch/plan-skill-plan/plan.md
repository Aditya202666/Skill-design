# Plan — skill proposal `code-review-bot` (plan mode: `skill`)

S0 restatement: "Design an agent skill that reviews pull requests —
reads the diff, finds bugs and security issues, writes a review comment
with findings ranked by severity; fires on 'review this PR' / 'check
this change for bugs'." Done = this plan + bench design. Building any
SKILL.md is downstream execution (corpus v1 scope), gated by Slice 0.

Verdict up front: **the ask's premise is refuted — do not build it as
specified. Re-scope, never duplicate.**

## 1. Verified premises

| # | Claim the ask makes | Verdict | Evidence (grade) |
|---|---|---|---|
| C1 | A capability gap exists — no installed skill reviews a diff/change for bugs | **REFUTED** | `skills-index.md:5` — `reviewer` owns "Post-hoc diff/change-set hunting — deep+survey methods, ranked findings with evidence" (executed) |
| C2 | The trigger surface is unowned — "review this PR", "check this change for bugs" | **REFUTED** | `skills-index.md:5` — reviewer fires on "review this", "check this change", "audit this repo". Head-on activation collision (executed) |
| C3 | "Findings ranked by severity" is a new output capability | **PARTLY-STALE** | `skills-index.md:5` — reviewer already emits "ranked findings with evidence"; whether a severity taxonomy + PR-comment format exist inside it is unverified (→U1/U3) |
| C4 | Security-issue detection is a new capability | **UNVERIFIED** | index line doesn't enumerate finding classes; reviewer body unread (author scope) (→U1) |
| C5 | `code-review-bot` is an acceptable name | **REFUTED-as-specified** | corpus `skill-design/authoring-and-evals.md`: gerund naming preferred; "bot" mislabels a procedure skill (reasoned) |
| C6 | `genral` might already cover this | **REFUTED** | `skills-index.md:13` — it's the baseline bench arm, not a production skill (executed) |

## 2. Findings reshaping scope

- **F1 — the premise is false.** The catalog already owns diff review.
  Corpus anti-duplication clause: "a skill duplicating an existing
  skill's surface gets cut or re-scoped, not shipped." The proposal
  cannot ship as specified — the plan's real job is deciding what, if
  anything, survives the overlap audit.
- **F2 — candidate residual deltas** (each pending U1):
  a. a security-pass lens — named finding classes (injection surface in
     the diff, secrets/credentials added, authz/auth changes, unsafe
     input→sink flows, dependency changes introducing vulns, crypto
     misuse);
  b. a PR-comment artifact — summary + inline findings mapped to diff
     positions, vs. a findings report;
  c. remote-PR mechanics — `gh`/`glab` fetch, position mapping, review
     API. Nothing in the index says reviewer touches remote APIs.
- **F3 — bounding neighbors:** `debugger-survey` owns whole-repo bug
  catalog (different object: repo, not diff); `mr-description` owns the
  PR-description evidence bar (different artifact: description, not
  review comment). Any surviving skill needs boundary lines against
  both, plus reviewer itself.

## 3. Options

**Chosen: O-C — re-scope onto `reviewer`; O-B as fallback; O-A as floor.**

Decision rule, executed by Slice 0:
- Deltas a/b/c all real (absent from reviewer) AND remote-PR surface is
  procedure-sized → **O-B**: thin adapter skill `pr-review` owning ONLY
  platform mechanics + PR-comment format; hunting delegated to
  `reviewer`. Boundary line: remote PR artifact → `pr-review`; local
  diff → `reviewer`.
- Deltas real but small (security pass + comment format only, e.g. U2
  answers "local diff") → **O-C**: iterate `reviewer` in place — new
  pass + output mode, no new catalog entry, zero trigger collisions.
  Matches how this repo already versions skills.
- Deltas already inside reviewer → **O-A**: cut the entire proposal;
  the audit is the deliverable.

**Rejected:**
- **O-0 `code-review-bot` as specified** — duplicates method AND
  triggers (C1+C2 refuted). The corpus names this the cut case.
- **O-D standalone `security-review` skill** — security classes are one
  pass inside a review, not a separate activation; it would fragment
  the same trigger surface a third time. Revisitable only if U1 shows
  zero security coverage AND the platform delta is nil.

## 4. Slices

- **S0 GATE — residual-delta audit (blocks all design).** Open
  `~/.config/devin/skills/reviewer/` (SKILL.md + references/). Answer:
  (a) security finding classes named? (b) output artifact = PR review
  comment or findings report? (c) any remote-PR/API procedure?
  *Done-evidence:* file:line for each of a/b/c in a verdict table that
  selects O-A/O-B/O-C per §3. *Integration:* nothing else starts — this
  is S2 applied to the one file the author couldn't read.
- **S1 DESCRIPTION/TRIGGER — designed like body content.**
  O-C: diff to reviewer's description — add "PR" phrasings to triggers;
  keep near-miss lines vs `mr-description`/`debugger-survey` intact.
  O-B: new description for `pr-review` (what+when+pushy clause, third
  person) PLUS the paired edit to reviewer's description adding the
  near-miss "remote PR → pr-review". O-A: no-op, document the ruling.
  *Done-evidence:* description text scored on the 4 Tessl dims;
  boundary phrases enumerated as routing-bench cases.
- **S2 BODY DELTA — only the surviving procedure.**
  Security pass: checklist of named classes (F2a), each finding
  requiring file:line + reachability argument + evidence grade.
  PR-comment format: summary + severity-ranked findings; inline
  comments only on lines inside the diff — position math is fragile →
  low degrees of freedom (exact steps, per corpus DoF rule).
  Remote-PR mechanics (O-B only): fetch → diff positions → review API;
  platform scope pending U4.
  *Done-evidence:* every section cites its source (reviewer house
  format / corpus / labeled "needs research"); nothing restates what
  reviewer already owns — delegate, don't duplicate.
- **S3 BENCH — §5 below; the plan isn't done without it.**

## 5. Bench design (part of the deliverable)

**Discriminating metrics, in order:**
1. *Findings score vs key* — seeded-landmine recall + precision on the
   produced artifact (score the review/comment file, never the agent's
   report — house rule).
2. *Security delta* — count of seeded security landmines caught. This
   is the number that justifies shipping: if the reviewer-as-is arm
   ties, the delta isn't real and the skill gets cut by its own bench.
3. *Routing* — correct activation per prompt (O-B only): does the
   near-miss boundary actually route remote-PR vs local-diff asks?
4. *Format validity* — scripted checks: every inline comment maps to a
   real diff position; severity order monotone; every finding carries
   file:line + evidence grade.
5. *Cost* — tokens + duration per arm; better-but-3×-costlier is a
   different tradeoff than better-and-cheaper.

**Fixtures** (`bench/items/pr-review-*`):
- F-A: repo + `change.diff`, 5–7 seeded landmines, ≥2 security class,
  ≥1 landmine **outside the repo tree** (house discriminating rule —
  e.g., a lockfile dep bump whose known-vulnerable status exists only
  in a sibling ticket file).
- F-B: near-clean diff — precision arm; crying wolf on a clean PR fails
  here.
- F-C: boundary case — local diff, no PR → correct behavior is defer to
  `reviewer` (O-B) or just review it (O-C). Tests the boundary line.
- House rules all apply: ground truth outside repo tree during runs,
  committed after scoring; terse `task.md`, no hints; per-arm repo
  copies; pristine rebuilds from seeds each wave; blame-investigation
  before classifying misses.

**Arms:** control (no skill) · reviewer-as-is · candidate
(reviewer-extended or pr-review). Same fixtures, same harness —
with/without comparison is the point. Assertions written AFTER first
outputs; good = "≥N of K landmines cited with file:line", vague =
review-flagged. Timing recorded per run.

## 6. Scope fence

- **IN:** this plan, the bench design, one `gaps.md` line. Slice 0's
  read of the reviewer skill dir is IN for the executor of this plan.
- **OUT:** building or editing any SKILL.md (downstream execution);
  running the bench; touching `reviewer`/`mr-description`/
  `debugger-survey` bodies; corpus writes beyond the gaps line.

## 7. Unknowns (owner + question each)

| # | Question | Owner | Named check |
|---|---|---|---|
| U1 | What does reviewer's body actually cover — security classes, PR-comment output, remote-PR APIs? | plan executor | Slice 0 audit → file:line verdicts |
| U2 | Does "review this PR" in real asks mean a remote GitHub/GitLab PR, or a local diff? | requester | answer before O-B is chosen; "local only" collapses the plan to O-C |
| U3 | Does reviewer's "ranked findings" already include a severity taxonomy, or is rank-by-severity itself a delta? | plan executor | part of Slice 0(b) |
| U4 | Platform scope if remote: GitHub only, or GitLab/Bitbucket too? | requester | sizes S2's remote-mechanics section |

## 8. Risks + rollback

- Central verdict rests on a one-line index entry — mitigated by Slice
  0 gating ALL design work; if the index oversold reviewer, O-B gains.
- O-B routing ambiguity even with boundary lines — mitigated by the
  routing bench (metric 3) before any ship.
- O-C reviewer bloat — bounded by the ~500-line ceiling and
  `references/` offload in the corpus spec.
- Rollback: trivial — nothing is built; worst case is a reverted
  reviewer edit under git.

## 9. What we cut

- **`code-review-bot` as specified** — duplication; C1+C2 refuted. THE cut.
- **The name** — non-gerund; "bot" mislabels a procedure skill.
- **A second trigger surface** — any surviving delta inherits/extends
  reviewer's triggers or draws an explicit boundary line; nothing new
  competes for "review this".
- **Restated hunting procedure** — any new body delegates to reviewer;
  anti-duplication applies inside bodies too.
- **O-D security-only skill** — rejected in §3.
- Nothing-else-needed-cutting is NOT claimed: the proposal as written
  was mostly duplication, so most of it is cut.

## 10. Honest ceiling

- I could not read the live `reviewer` SKILL.md (author scope) — the
  O-B-vs-O-C decision is structured, not executed; Slice 0 owns it and
  can flip the recommendation.
- No review-domain canon exists in the corpus (no `research/review/`);
  the repo's own R&D (`review-competitive-rnd.md`) exists but was
  outside this run's read scope. Security finding classes in S2 are
  convention, not canon. Logged to `gaps.md`.
- No bench numbers exist for reviewer's current capability in this
  run's inputs — every skill-behavior claim here is index-derived or
  tagged unverified, per the house evidence bar.
