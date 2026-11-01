# Design plan: `code-review-bot`

Source: `ask.md` — "reviews pull requests: reads the diff, finds bugs and
security issues, writes a review comment with findings ranked by severity.
Fires on 'review this PR' / 'check this change for bugs.'"

## 1. Premise check — the ask collides with `reviewer`

Mapping each requirement in the ask against the installed catalog:

| Ask requirement | Already owned by |
|---|---|
| Reads the diff | `reviewer` — post-hoc diff/change-set hunting |
| Finds bugs | `reviewer` — deep + survey methods |
| Findings ranked by severity | `reviewer` — ranked findings with evidence |
| "check this change for bugs" trigger | `reviewer` — literally owns "review this" / "check this change" |
| Security issues | partially — `reviewer` hunts correctness; no dedicated security pass is listed |
| **PR as input** (URL/ref → diff, base/head metadata) | **unowned** |
| **Review comment artifact** (verdict + summary + inline-anchored findings, postable/posted) | **unowned** |

Roughly two-thirds of the ask is already `reviewer`'s job. Building
`code-review-bot` as described would fork the hunting engine and create a
trigger fight on the exact phrases `reviewer` owns. The genuinely new
surface is the **PR review lifecycle**: acquire a PR by reference → hunt →
compose a verdict-bearing review comment → optionally post it.

Precedent for a separate skill: `mr-description` already owns the
*description* artifact on the same platform surface; the review-comment
artifact is the symmetric gap. Ownership boundary is clean:

- `reviewer` = findings **engine**. Input: diff/change-set. Output: ranked
  findings with evidence. Never touches a PR platform.
- `code-review-bot` = PR **surface**. Input: PR reference. Output: a
  posted/postable review comment. Never invents its own hunting method —
  it runs the reviewer playbook and owns everything around it.

**Decision: build `code-review-bot` as a thin PR-surface skill that reuses
the reviewer method.** Alternatives considered:

- *Extend `reviewer` with a PR mode* — rejected: platform acquisition,
  inline-comment position math, verdict semantics, and idempotent
  re-review are real complexity unrelated to hunting; `reviewer` stays
  pure for local diffs/commits/staged changes.
- *Standalone duplicate engine* — rejected: trigger collision on "check
  this change for bugs," and two diverging hunt methods to maintain.

## 2. Skill definition

**Name:** `code-review-bot`

**Owns:** turn a PR/MR reference into a review — verdict (approve /
comment / request-changes), summary, findings ranked by severity,
anchored to file:line (inline positions where the platform supports it).

**Fires on:** "review this PR/MR", "post a review on \<url\>",
"check this PR for bugs". **Does not fire on:** bare "review this
diff/commit/file" or "check this change" with no PR in context →
`reviewer`. Disambiguation rule: PR-shaped input (URL, `owner/repo#123`,
"the PR/MR") → `code-review-bot`; anything else post-hoc → `reviewer`.
Ambiguous "check this change for bugs" resolves by context: PR in scope →
bot; bare working tree → `reviewer`.

**Iron law (evidence bar):** every claim in the review body traces to
something seen — file:line + what breaks + how it was found. No finding
without evidence; speculation is downgraded to a labeled question. Never
post a review you wouldn't sign. Honest severity over flattering — a
clean PR gets a clean review, not a padded findings list.

## 3. Method (pipeline)

1. **Resolve the PR.** URL/ID → fetch metadata (title, description,
   base/head SHAs) and the full diff (`gh pr diff`, `glab mr diff`, or
   git range-diff fallback). Verify the fetched diff matches the PR
   actually under review. Cannot resolve → ask, never guess.
2. **Scope.** Changed files, size, languages. Read context around each
   hunk — the diff alone hides callers/callees and sibling breakage.
3. **Hunt** — reviewer playbook, two passes: survey the whole diff for
   patterns, then deep-trace each risky hunk. Explicit **security
   checklist** (the ask's differentiator over `reviewer`): injection,
   authn/authz gaps, secrets/credentials in diff, unsafe deserialization,
   crypto misuse, dependency/config changes. A security claim needs a
   concrete exploit path or it is filed as a "hardening note," not a
   finding.
4. **Rank.** Severity tiers: blocker / high / medium / low / nit. Each
   finding: severity, file:line, claim, evidence, suggested fix. Merge
   hunks sharing one root cause into a single finding. Drop anything
   without evidence.
5. **Compose.** Verdict rule: request-changes iff ≥1 blocker or high
   finding stands; approve-with-comments or comment otherwise. Structure:
   verdict line → one-paragraph summary → findings ordered by severity,
   each anchored file:line → nits separated at the bottom. Reviewer
   voice: direct, no sycophancy, no meta-commentary about the review
   process.
6. **Emit or post.** Default is **draft**: print the review body for
   inspection. Post (`gh pr review` / `glab`) only when asked, and state
   exactly where it will land before posting. **Re-review:** fetch own
   prior review first; mark findings resolved/standing instead of
   duplicating them.

## 4. Red flags (anti-rationalization)

- "Diff looks clean" asserted after reading hunks only, without the
  context sweep.
- Findings invented to fill a quota — fewer honest findings beat a padded
  list.
- Posting without showing where the review will land.
- Approving while a high/blocker finding stands unresolved.
- Two findings that are the same root cause in two hunks — merge.
- Reviewing the PR's *description* instead of its diff — that's
  `mr-description`'s surface.

## 5. Cuts (explicit non-goals)

- Fixing what it finds → `coder` (write-time) / `debugger-deep` (symptom).
- Local diffs, commits, staged changes with no PR → `reviewer`.
- PR description quality → `mr-description`; how-to-test → `test-steps`.
- Pure style/nitpick-only reviews — below the evidence bar unless asked.

## 6. Files & layout

- `skills/code-review-bot/SKILL.md` — frontmatter (name, owns,
  activation pairs incl. the `reviewer` disambiguation), iron law,
  method, security checklist, severity/output contract, red flags, cuts.
- Mirror to live dir per the sync rule (`cp -r` both ways, whole dir).

## 7. Open questions (resolve at build time — tagged unverified)

- Platforms: GitHub only, or GitLab too? Catalog says "MR/PR" — design
  the acquire/post steps behind a per-platform recipe.
- Does `reviewer` export a callable method, or must the hunt checklist be
  inlined? Check `reviewer`'s SKILL.md before writing; prefer delegation
  when both are installed, inline the minimal checklist otherwise.
- Inline comment positioning requires diff-position math on GitHub's API —
  v1 may anchor findings as file:line in the body only; promote to true
  inline comments in v2.
- Post-by-default vs draft-by-default — this plan assumes draft; public
  posting is a one-way action.

## 8. Slices (implementation order)

1. SKILL.md skeleton: owns, activation pairs + `reviewer` boundary, iron law.
2. PR resolution + diff acquisition recipes (gh / glab / git fallbacks).
3. Hunt pass: port the ranked-findings contract + add the security checklist.
4. Composer: severity ranking, verdict rule, review-comment template.
5. Post path: draft default, explicit land-location, re-review dedup.
6. Bench + eval (below), then sync to live dir.

## 9. Bench plan

- Fixtures: 2–3 fixture PRs (real `change.diff`-style) with planted bugs
  including ≥1 security landmine and ≥1 "clean PR" control. Ground-truth
  key lives outside the repo tree until scoring.
- Arms: `code-review-bot` vs `reviewer`-alone control. The control should
  demonstrate the gap: findings without the review-artifact shape /
  verdict / PR routing.
- Score the produced review comment against the key, not the agent's
  self-report: findings recall, severity calibration, verdict
  correctness, fabricated-finding count (must be 0), correct trigger
  routing (did a bare-diff prompt still route to `reviewer`?).

## 10. Reconciliation — ask → design

| Ask | Met in |
|---|---|
| Reads the diff | step 1–2 (PR resolution → diff + context) |
| Finds bugs | step 3 (reviewer playbook, survey + deep) |
| Security issues | step 3 security checklist + exploit-path bar |
| Review comment ranked by severity | steps 4–5 (tiers, verdict, template) |
| "review this PR" trigger | §2 fires-on |
| "check this change for bugs" trigger | §2 disambiguation (PR-context → bot) |
