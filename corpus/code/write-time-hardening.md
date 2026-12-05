---
topic: code/write-time-hardening
sources: [Ousterhout "A Philosophy of Software Design" 2e (2021) — T0 (deep modules; comments describe what code can't; define errors out of existence; strategic vs tactical programming; "Decide What Matters" ch.), Nygard "Release It!" 2e (2018) — T1 (stability patterns: timeouts, retries w/ backoff, circuit breakers, bulkheads, fail fast, let-it-crash), Google eng-practices "Small CLs" (fetched 2026-12-05) — T1 (small self-contained changes: reviewed faster/thoroughly, fewer bugs, easier rollback; refactorings separate from behavior changes; ~100 lines reasonable / ~1000 too large is reviewer judgment), Google Python Style Guide §3.8/§3.10/§3.12 (fetched 2026-12-05) — T1 (docstring required for public API / nontrivial size / non-obvious logic; comments never describe code; TODO(resource): format), Beck "Tidy First?" (2023) + Fowler Refactoring — T0 (separate tidying from behavior change; one thing per change), existing corpus: code/implementation-planning.md, system-design/fundamentals.md (measurement discipline), testing/test-design.md (fault model), research/readability-principles.md (design repo — the shape canon this file extends)]
last-verified: 2026-12-05
coverage: [the two-phase shape (working code → named hardening pass) and why phase-1 alone ships fragile, error-handling canon (define-out-of-existence, throw-early/catch-late, stability patterns, idempotency), the write-time failure enumeration, efficiency canon (complexity-class vs premature optimization, the cheap smell list, where measurement canon lives), comment format canon (docstrings vs inline vs TODO, never-describe-code, ticket archaeology), long-term findability (names-as-index, module docs, the 6-months test, Hyrum's-law writing corollary), minimal-diff evidence (small-CLs rationale, tidy-first separation, agent over-production failure mode)]
boundary: does NOT cover test authorship (testing/test-design.md), system-level perf budgets/SLOs (system-design/fundamentals.md), review-time defect hunting (reviewer skill), language-specific style rules (linters own those), prose style for human-facing docs (explanation/report-craft.md). Comment *content* canon (why-not-what) already lives in the coder skill's Shape block + research/readability-principles.md — this file adds format + findability, not a second shape canon.
---

# Write-time hardening — working code is phase 1, not the deliverable

The gap this file fills: code that passes its demo but was never
hardened. Phase-1 thinking selects for "it runs"; the failures that
matter live in what demos don't exercise — bad inputs, missing
resources, scale, the reader who arrives in six months.

## 1. The two-phase shape — and its honest caveat

```
Phase 1 — WORKING:    contract satisfied, happy path + named
                      break-attempts pass, guards fire
Phase 2 — HARDENING:  a named pass over the diff for the three
                      surfaces phase 1 doesn't exercise:
                      failure handling · efficiency · legibility
                      for the future reader
```

- **Phase 2 is a checklist pass, not vibes.** "Also handle errors
  and make it fast" produces nothing; the pass enumerates the
  surfaces below against the actual diff.
- **Phase 1 must already be contract-true.** The working version
  isn't "fragile draft" — it satisfies the ask's verifiable criteria
  with its guards firing. Hardening adds resilience, it doesn't
  substitute for correctness. (Beck's ordering, made explicit:
  get it working, then tidy/harden — but never ship phase 1 alone
  as "done".)
- **One thing per change still holds.** Tidying (names, structure)
  and hardening (new failure paths, retries) and the behavior change
  are three different diffs when they can be — Google's small-CLs
  canon: refactorings ship separately from bug fixes; a mixed diff
  can't be reverted or reviewed at the granularity of its parts.
  When they can't be separate (a fix IS the hardening), say so in
  the report.

## 2. Error handling — the canon

Ordered cheapest-first; the first move is usually elimination, not
handling.

| Rule | Source | Operational form |
|---|---|---|
| **Define errors out of existence** | Ousterouth | Before writing a handler, ask whether the design can make the failure impossible — validate at the boundary so downstream never sees the bad state; a `null` that can't occur beats ten null checks. Handling is the fallback for what design couldn't eliminate |
| **Throw early, catch late** | readability canon | Validation happens at the trust boundary; errors propagate to the layer that can act on them (retry, report, abort). Never handle at the same level you detect — that spreads partial-state bugs |
| **Every outbound call gets a timeout + a failure answer** | Nygard / coder check 9 | No unbounded wait: connect/HTTP/DB/queue calls carry a deadline and a defined "what when it fails" (retry, degrade, surface). A hung call is a leak that looks like patience |
| **Retries are bounded, backed off, and safe to repeat** | Nygard | Retry only idempotent operations or operations made idempotent (idempotency keys, upserts); exponential backoff + jitter + a cap; retrying a non-idempotent write is a duplicate-bug generator |
| **Fail fast, fail loud** | Nygard | A detected bad state surfaces immediately with context — never swallowed, never defaulted into a wrong-but-plausible value. Silent degradation is the worst failure class (reviewer S-1 hunts it post-hoc; write it correctly first) |
| **Let it crash where crashing is cheaper** | Nygard | For worker/daemon contexts, a fast crash + restart beats a limp half-state — IF the restart path and the partial-write story are designed. Crash-only is a design choice, not an absence of error handling |
| **Empty/error input is not a wipe** | coder check 9 / miss-shapes | The destructive path must not fire on absent/malformed input — "nothing arrived" ≠ "delete everything" |

**The write-time enumeration (the actual phase-2 move):** list every
operation in the diff that can fail — parse, call, write, convert,
index — and for each name: who sees the failure, what state is left
behind, and whether retry is safe. An operation with no answer is a
finding against the diff, not a detail.

## 3. Efficiency — complexity class first, measurement second

The canon tension, resolved: **Knuth's "premature optimization" bans
micro-optimization before measurement — it does NOT ban choosing
the wrong complexity class.** O(n²) on unbounded input is a bug at
write time, not a tuning problem later.

1. **Name the scale before writing the loop.** Rows, requests/sec,
   payload size, fan-out — one line in the report ("handles ~10k
   rows per run" / "per-request path, p99 budget 200ms"). No number
   → the simple version ships with the assumption named.
2. **If scale is small and bounded, simple wins.** Don't add
   caching, batching, or indexing machinery for 200 rows — that's
   the over-engineering failure in a different costume.
3. **If scale is unbounded or hot, the complexity class is the
   contract.** The cheap smell list — each grep-able, none needs a
   profiler:
   - **N+1**: a query or call inside a loop over items that could
     batch (per-row SELECT, per-item HTTP)
   - **Unbounded result**: a fetch/list with no LIMIT, pagination,
     or streaming where the input can grow
   - **Repeated work in a loop**: hoistable computation, re-parsed
     constants, re-opened connections
   - **Sync-in-async**: blocking call inside an event loop / async
     context
   - **Missing index implied by a new query shape**: new WHERE/
     ORDER BY on a large table
   - **O(n²) membership**: linear scan inside a loop where a set/
     map exists
4. **Measurement canon lives elsewhere.** "Fast enough" as a
   number (metric + percentile + condition + reason), profiling
   discipline, and the honest-revert rule are
   `system-design/fundamentals.md` — cite it, don't restate.
   Write-time hardening names the scale assumption; it doesn't
   benchmark.

## 4. Comments — the format canon

Content rule (already canon): names say *what*, comments say *why* —
one line, only what the code can't show. This section adds the
*format* layer Google-style guides actually specify:

| Element | When it exists | Format rule |
|---|---|---|
| **Module/file docstring** | every file | one-line summary + what it exports/contains + usage. The entry point for the lost reader — the cheapest findability investment there is |
| **Function/class docstring** | public API, nontrivial size, or non-obvious logic — mandatory; trivial private helpers optional | summary line (imperative or descriptive, consistent per file) + contract: Args / Returns / raises / side effects. Describes the CALLING contract and semantics — implementation details that matter to callers only; internal mechanics belong in inline comments |
| **Block comment** | tricky sections — "if you'd explain it at code review, comment it now" | precedes the operation; says WHY this approach / what invariant holds, never WHAT the next line does |
| **Inline comment** | non-obvious one-liners | end-of-line, minimal; the non-obvious *reason* ("`# i is 0 or a power of 2`") |
| **TODO** | temporary code, known-imperfect shortcuts | `TODO(<resource>): <explanation>` — bug link or specific date/event, searchable; never a person's name. An ownerless TODO is a finding |

Two guardrails that keep comments honest:

- **Never describe the code.** "Now iterate the array and check
  each element" is noise — the reader knows the language better
  than the comment does. If the comment restates the statement,
  delete one of them (usually the comment).
- **Comments are claims too.** A comment asserting an invariant
  ("caller always passes sorted input") is a premise-verification
  target — stale comments are worse than none because they're
  trusted. When behavior changes, the comment changes in the same
  diff or gets deleted.

## 5. Long-term findability — written for the 6-months reader

Code is read far more than it's written, and mostly by people (or
agents) who weren't there. Findability is designed, not hoped for:

- **Names are the search index.** The future reader finds code by
  grepping domain vocabulary — name things what they ARE in the
  project's language, not what they do in your head that day. A
  function named for the ticket ("fixEng1234") is invisible to the
  next search; named for the concept ("parseFeedCursor"), it
  surfaces.
- **Structure before comments.** If a region needs a paragraph of
  comments to be navigable, the structure is wrong — split the
  module, name the section, convert the comment into a function
  name. Comments explain *why*; structure carries *where things
  are* (Ousterhout's deep-module rule: small interface, real
  implementation behind it).
- **The module docstring is the map.** "What this is, what it
  exports, how it's used" at the top of the file is the cheapest
  possible answer to "where does X live" — write it like the file
  will be found by someone who knows nothing.
- **Link the archaeology, don't depend on it.** Ticket/issue refs
  in comments and commit messages give the *why* a durable pointer
  — but tickets get lost, projects get renamed. The code + its
  comments must stand alone; the link is provenance, not the
  explanation.
- **Hyrum's-law corollary for writing:** every observable behavior
  becomes a dependency. Write public surfaces (names, return
  shapes, file formats, CLI flags) as if someone will depend on
  them — because someone will. Deliberate surfaces, not accidental
  ones.
- **The 6-months test:** could a new reader answer "what does this
  do, why does it exist, what breaks if I change it" from names +
  module doc + comments alone? Each "no" names the cheapest fix —
  usually a better name or a module docstring, rarely more prose.

## 6. Minimal diff — the evidence for "just a simple fix"

The user's complaint (agents producing growing diffs where a small
fix does) is a documented failure mode, and the canon sides with
small:

- **Google small-CLs** (fetched 2026-12-05): small self-contained
  changes are reviewed faster AND more thoroughly, less likely to
  introduce bugs, cheaper to roll back, easier to merge. Reviewers
  may reject a CL for size alone. "~100 lines reasonable, ~1000 too
  large" is the stated scale — judgment, not law, but the direction
  is measured.
- **Beck/Fowler**: refactorings and behavior changes are separate
  changes — mixing them destroys independent revertibility and
  makes review unable to attribute intent.
- **The agent-specific trap:** an agent asked for a fix will
  legitimately "complete" the pattern — fix all sibling sites,
  add the missing test, tidy adjacent code — each defensible, the
  sum a diff 5× the ask. The counter is already procedural (coder
  frame 3 + check 7b: smallest *complete* change, cut what the ask
  didn't need) — this file adds the *why* and the phase-2 warning:
  **hardening is not a license to expand scope.** A phase-2 pass
  that doubles the diff has become a second feature; name it as
  such or cut it.
- **Deletion beats addition** remains the tie-breaker — every line
  is a liability (SWE@Google canon, already in coder Shape).

## 7. What the canon doesn't settle

- The right comment *density* — canon says "non-obvious gets a
  comment", not a ratio; house style governs.
- Docstring conventions beyond Python (JSDoc/Javadoc/rustdoc
  details) — the *when* transfers, the *syntax* is per-language.
- Whether phase-2 hardening should be a separate commit/PR —
  small-CLs says separate when separable; the agent equivalent
  (separate run vs same run) is a workflow choice, not canon.
- Real performance budgets — `system-design/fundamentals.md` owns
  the measurement side; this file owns the write-time smell list.
