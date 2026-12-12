---
name: test-steps
description: Generate How to Test sections for MRs/PRs or standalone test instructions. Two settings — tech level (1=UI only, 2=UI plus read-only logs/DB/queues, 3=full access including DB writes and code) and format (scenarios or steps, default scenarios).
---

When asked to provide test steps, a How to Test section, testing instructions, or QA scenarios for a change, produce a single `## How to Test` section using the settings below.

## Settings

The user picks both settings per request. If not specified, use the defaults: **tech level 2** and **scenarios**.

### Tech level — what the tester is allowed to touch

- **1 — UI only (non-technical):** The tester can only use what a normal user sees: storefront pages, admin panel, dashboards, notifications. Steps must never mention logs, databases, queues, queries, pods, or code. Write for someone who has never opened a terminal.
- **2 — UI + read-only internals (default):** The tester can use everything from level 1, plus read-only access to application logs, MySQL/Postgres SELECT queries, Redis/queue inspection, and pod/job status. Steps may name exact log strings, tables, columns, and queue names — but must never require a DB write, a deployment/kubectl action, an endpoint/curl call, or code access.
  - **Declared access extensions:** the requester may grant extra access at any level — e.g. "level 2, and the tester can also enqueue sync jobs, edit store-side data, and write the `data_sources` table". Honor every declared capability — write steps that use it, including writes on their own systems — and restate it in the Settings line, e.g. `Settings: tech level 2 (tester can enqueue sync jobs, edit store data, write data_sources.state), scenarios`.
- **3 — full access:** The tester has engineering-level access: DB writes, running code/scripts locally, calling endpoints, exec'ing into pods, modifying data. Steps may include INSERT/UPDATE statements, local commands, and curl calls. Still scope every step to the change — do not turn "full access" into a license to rebuild the world.

A step that requires access the level does not grant is a broken step — and so is one that names a screen, form, field, or input you haven't verified. Rewrite it at the highest level the tester has, or mark the unverified surface with an owner and a check, instead of writing it from imagination.

### Format — how the checks are written

- **scenarios (default):** Each check is a named scenario with three parts —
  `Scenario:` what situation is being verified,
  `Do:` what the tester does (in order, if multiple actions),
  `Expect:` the observable result that means pass.
- **steps:** A flat numbered checklist. Each item is one action plus its expected result in a single line: `1. Do X — expect Y`.

Whichever format is used, every check ends with an observable expected result. Never write a check that has no visible pass/fail signal.

## Coverage — what the checks must include

1. **Scope first.** Start the output with two short lists: `In scope` (what the change touches) and `Out of scope — must behave exactly as before` (the neighbors: other resources, other stores, other platforms). Every out-of-scope entry earns at least one check proving it is unchanged.
2. **Steady state, not only transitions.** For every state a thing can end up in, include a check that it *stays* quiet when the same input runs again — stays deleted, stays empty, stays disabled. Transitioning into a state and remaining in it are different cases; conditional-on-stored-state logic breaks on the second.
3. **Each expected result uses two signals where available.** The log line AND the stored row AND the downstream effect (or its absence). One metric alone can lie.
4. **One purpose check at the end.** The real signal still gets through: the true change reaches its consumer (search, dashboard, downstream service). Silence is only success when real changes still arrive.
5. **Hypothesis where one exists.** If code review produced a suspected break, name the mechanism inside the scenario's `Expect:` — e.g. "likely fails because the condition reads the stored flag". A pass then disproves a real suspicion instead of just observing nothing caught fire.
6. **UI steps ground in the real surface, not the imagined one.** Before a step names a page, form, field, button, or navigation path, verify it exists — read the UI's own code when that repo is local (a sibling repo is local), else the ticket's evidence or a screenshot. Name what the user actually sees — the real page and field labels, not the code's names — and the path they take to get there. Every input a step uses must be enterable: a form that rejects the bad value client-side makes the step unexecutable (broken like an access-locked one — name which input blocks it and what's still testable). UI unreadable locally → surface details are `assumed` + who can verify: QA meets an unverified step as a failure, not an instruction.
7. **Every named detail is verified against the code, not imagined.** The same rule as UI applies to everything a check names: table and column names (read the schema files / migrations, not memory), JSON paths, queue names and job-id shapes, log strings (copy them verbatim — typos included), API routes, env vars, file paths, dedup/merge behavior that changes what a tester must feed in. Sibling repos count as local — go read them. A check built on a guessed name fails in QA's hands, not yours; anything unverifiable ships as `assumed` + owner + named check.

## Output

One `## How to Test` section (or standalone file in `work/<item>/`) with this anatomy, in order:

1. **What changed** — two or three sentences in plain terms: what the change does and what was broken before. No file names, no jargon.
2. **Scope lists** — `In scope` / `Out of scope — must behave exactly as before` (Coverage 1).
3. **Before you start** — every environment fact a tester needs, stated once: which database/schema, how tables/queues/files are named, how test data enters the system, how to trigger the change, and where each signal lives (which service's logs, which queue board and tab, which UI page, which API route). A canonical check query belongs here when several scenarios share it — scenarios then reference it instead of repeating it.
4. **The checks** — scenarios or steps per the chosen format.
5. **Cannot verify** — one line per uncovered path, with the access level or owner that can cover it.

Write checks a human can follow verbatim; be exact where the tech level allows (exact log strings, exact SQL) since the same section also serves automated readers. SQL must run verbatim — right engine, right operators, real names — not pseudocode. Each scenario's `Expect:` carries the runnable SQL or exact log string inline, with placeholders filled by the concrete values that scenario uses, and names the exact places to check (service, queue tab, log line, UI element, API route). Keep mechanism explanations in "Before you start" — a scenario should read as do-this, expect-that, nothing a tester must decode.

Write the prose in plain English a tester from outside the team can follow. Prefer everyday words over engineering jargon — "the slot frees up" not "the concurrency slot is released", "a new pod starts" not "lastState.terminated exitCode 1", "database trouble" not "DB hiccup". When a technical term is unavoidable (queue name, pod, exit code), explain it briefly the first time it appears. Exact log strings, SQL, table and column names stay verbatim — it is the surrounding language that must be simple. Short sentences, one idea per line; cut every clause a tester doesn't need in order to act.

## Work dir

When `work/<item>/` exists for this MR/ticket, write the section to
`work/<item>/mrs/<slug>/test-steps.md` as well as printing it — the
item dir is the unit's record, and each MR gets its own dir
(`mrs/mr-318/`, or the branch slug before the id is known). The test
section describes one MR's surface: a per-MR deliverable, latest
regeneration overwrites; a second MR on the same ticket gets its own
`mrs/<slug>/`, never shares the file. No item dir →
response-only; don't create one just for this. Writing into `work/`
carries the same setup duty as any run: the dir must be gitignored —
check `.gitignore`, append the entry if absent, and say so in the
presenting message.

## Rules

1. Scope checks to the changes made — not generic testing of the whole system. Each changed code path gets at least one check that exercises it end-to-end through an observable signal, not only code inspection.
2. State the chosen settings at the top of the output, e.g. `Settings: tech level 2, scenarios`.
3. Do not mention environment-specific issues in checks (e.g., type errors that appear only in a local checkout because a submodule or dependency differs). Describe expected results as they hold in CI/production.
4. If a changed path cannot be verified at the chosen tech level, say so in one line under the section (e.g., "Cannot verify at level 2: cache invalidation needs a Redis write — requires level 3") instead of silently omitting coverage.
5. The message presenting the section is the deliverable's cover — it reads for the requester who wasn't watching: what the change does in plain terms, what was produced (settings used, N checks), what can't be verified at the chosen level and who can, and what's left for the reader. A reader outside the team can follow it — and could hand it to a tester without adding explanation. Whatever the change touches outside the diff (a queue, a config key, another service) gets a bounded one-line explanation or a named assumption — never a bare name the reader must resolve. Bullet points; every file/code reference is a link to the file, not a path to hunt for.
6. Never mention, attribute, or reference AI, Devin, or any AI tool in generated text. The output should read as if written by a human engineer.

## Boundary

- **`tester`** owns authored test artifacts — runnable specs and
  suites. This skill writes instructions a human follows; it never
  authors test code.
