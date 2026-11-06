# Live-run review — coder / reviewer / plan-code on ENGG-3306

First live (non-bench) dataset: one real ticket run through the
plan → code → review → fix loop in production repos, 2026-11-17.

Dataset: 13 runs, 2 repos, 2 MRs.

| repo | runs | MR |
|---|---|---|
| `dw-sync-initiator` | plan-code → coder → reviewer ×3 → coder ×3 | !262 |
| `data-warehouse` | plan-code → coder → reviewer ×2 → coder | !1004 |

Artifacts read: all `work/ENGG-3306/**` files in both repos, both
`plan.md`s, `review-feedback.md`, `mr-description.md`, `test-steps.md`,
plus `git log`/tree state of `dw-sync-initiator` to score claims
against the actual commits.

## Headline

The loop worked. Reviewer produced the two highest-value catches in
the dataset (both outside the diff, found by purpose-check). Coder's
evidence discipline held under real conditions. Plan-code's claim
grading prevented building the ticket's literal (wrong-shaped) fix.

But a second read of the whole trail — scoring what the loop
*didn't* do, not just what it did — surfaces the bigger story:

- **The ticket's actual outcome needed a second repo, and no skill
  run found that.** The "merchant sees the real message" goal failed
  end-to-end until data-warehouse also changed — discovered by a
  *human* comment on MR !262 (`review-feedback.md`), not by any run.
  Plan-code flagged the upstream hop as an owned unknown — then
  nobody closed it, and its assumed answer ("reasoned yes, it's the
  CustomError contract") turned out **false**.
- **The plan's scope fence excluded exactly where the diff went.**
  "Must not change" listed `platforms/*`, `3dCartCallBack.ts`, and
  upstream services. The final diff touched all three — plus spawned
  a second MR in a fenced-out repo.
- **Same-class findings dribbled across rounds.** Adapter swallows
  (r1), missing-field throws + debug log (r2), missing-param
  siblings + hardcoded secret (r3) — members of classes already
  named in round 1 kept arriving one round late. Five review runs
  where a complete class census in round 1 prices the family once.

Plus the first-pass findings below: one confirmed reviewer miss,
one coder process gap, one plan-code cut refuted by a probe.

## reviewer — at or above design intent

Worked (evidence):

- **Purpose-check (B-2) is the star catch.** data-warehouse run 03:
  `platforms.ts:109` logs a raw got-9 error — `consumer_secret` /
  `X-API-Key` reach logs via enumerable `path`/`url`/`gotOptions`.
  Same request path, same bug class the MR exists to close — the MR's
  own claim ("credentials no longer reach logs") was false while it
  stood. Bonus: reviewer verified the MR's fix (`redactSecrets`)
  *doesn't* close it (secret lives inside string values under
  non-matching keys), preventing a wrong fix.
- **Version-conditional evidence.** Error enumerability re-probed
  against got-9 (data-warehouse) separately from got-10
  (sync-initiator) — same library family, different major, different
  answer. S-2 "conditions actually read" working.
- **Parity hunt caught a silent regression.** Currency catch's new
  log shape dropped the stack trace the old `objectify(err)` produced
  (run 03 finding 4) — invisible in the diff's intent.
- **Adversarial probe refuted the plan's cut** — express accepts
  array bodies (executed), so `[{accessToken:"shpc_x"}]` bypassed the
  flat-body `redactSecrets`. Forced the recursion.
- **Survey breadth priced the class.** 9-adapter swallow census
  (run 03 finding 1), all-33 `logger.debug` sweep, 58 `throw new
  Error` sites → missing-field 500s, woo debug-log leak, **3dcart
  unhandled-rejection process crash (HIGH, run 07)** — a real crash
  bug nobody ticketed, found by P-3 + stack knowledge.
- **User-conflict handled right.** "Tests uncommitted per
  instruction" → carried as WAIVED across rounds, never dropped
  silently, never re-litigated.
- **Re-review verification, not acceptance.** Round-2/3 findings
  re-derived (instanceof chain re-walked; `error?.message` probed
  per got error type for URL leakage).

**The miss (confirmed against git tree):**
`src/platforms/microsoft-dynamics/utils.ts:9` carries the *same
literal* `clientSecret` as the `microsoftDynamicsOnboarding.ts:26`
finding — present since `e3935f7`, still there now. Four review
rounds + a plan sweep never found it. One `grep 'W7_4h'` or
`grep "clientSecret = '"` finds it in seconds. The sibling sweep ran
for throws (58 sites) and log calls (33 sites) but not for the
finding whose signature *is a literal value*.

→ **Iteration R1:** when a finding's signature is a literal
(hardcoded secret, magic constant, magic string), the sibling sweep
greps the literal itself and its identifier — the cheapest sweep
that exists. Add to the operative list / sibling-sweep hunt.

→ **Iteration R2 (marginal):** pre-existing findings get an explicit
disposition — `fold-in`/`follow-up`/`accept-risk` + why. Reports did
this informally ("3-line fix, fits the MR's theme"); making it
required makes the scope-growth decision visible. Three rounds of
ever-widening pre-existing finds took !262 from 2 files to ~20 —
justified here (found a process crash), but the expansion rule
should be stated, not ambient.

**Purpose-check stopped at the repo boundary.** B-2 verified the
friendly message reaches sync-initiator's HTTP response — the
ticket's outcome is the merchant *seeing* it. The drop happened one
hop up in data-warehouse, a local repo nobody opened during any of
the 4 review rounds (the human review found it instead). Same for
the credential sweep: data-warehouse logs the validated config on
every *successful* save — same leak class on the happy path, one
service up.

→ **Iteration R3:** purpose-check walks the effect chain to the
edge of what's locally checkable — "the effect arrives" means it
arrives at the end of the reachable chain, not the boundary of the
diff'd repo. Where the chain leaves local code, the stopping point
is named with an owner inside the loop.

**Same-class dribble across rounds.** Round 1 found the swallow
class (9 sites) + 3dcart's `code` log. Round 2 found same-family
members the r1 sweep didn't enumerate (missing-field throws outside
`try`, the `logger.debug` leak). Round 3 found two more
missing-param siblings + the hardcoded secret. Each round's new
code legitimately re-armed the passes (rule 7), but members of
*classes already named* kept surfacing one round late — each a new
finding, each costing a full review round to land.

→ **Iteration R4:** the first round that names a bug *class* with
pre-existing members enumerates the whole class once — every member
listed with a disposition — instead of discovering the rest in
later rounds. One census, one triage decision; later rounds then
only find genuinely new classes.

## coder — discipline visible; one process gap

Worked (evidence):

- **Guard-fire standard met repeatedly.** "fired on shpc_/shps_";
  R1–R4 counterfactual walked ("R1 fails if userMessage line
  reverted"); live 401 probe through real `adapterCall`;
  `LOG_LEVEL=debug` probe; crash probe on the real router
  (`GET /3dcart/redirect-uri` → process stays alive).
- **Sibling sweep beyond the brief** (check 7): +2 `getCurrency`
  catches not in the findings; all-33 debug-site sweep; 7
  missing-field guard conversions.
- **Plan treated as input, not gospel.** data-warehouse run 02
  deviated from plan's `util.ts` placement → standalone
  `redactSecrets.ts`, with mechanism (util.ts pulls a DB pool at
  import; single-purpose utils are the convention). Justified
  deviation is the desired behavior.
- **Fix-falsified-by-test handled correctly** (run 08): `must()`
  version broke `queueUtility.test.ts` → soft read + justification
  ("must() throws at import → loses the whole service").
- **Honest tiers throughout** — written ≠ verified; uncommitted
  tests named every round; pre-existing tsc/build errors separated
  from introduced ones.

**The gap (evidence-backed):** ENGG-3226's *pre-staged* files were
swept into the first commit by a plain `git commit`; the commit had
to be rebuilt (run 02 report, "Repo hygiene notes"). Nothing in the
skill covers the index — "every changed line traces to the ticket"
audits the diff, not what's staged.

→ **Iteration C1:** Done Gate += "before committing: enumerate the
staged set (`git status`) — the commit contains only the change's
files; unrelated staged/unstaged work is named, not swept."
(Matches the user's commit-files rule; gives it a mechanical check.)

**Owned unknowns don't propagate to the implementer.** The plan
assigned "Does web-app/data-warehouse render `message` verbatim" to
*implementer (quick check)* — no coder run ever performed or even
re-mentioned it. It wasn't silently dropped (the "not verified"
sections are honest) — it was never picked up: nothing in the
skill says plan unknowns owned to the implementer become the run's
obligations.

→ **Iteration C2:** when implementing a plan, its unknowns ledger
is part of the obligation set — each unknown owned to the
implementer is closed in a slice or carried as explicitly
unresolved in the report. (If the owner is really another repo,
that's P3's problem — but owned-to-me means done-by-me.)

## plan-code — claim-grading earned its keep; cuts need the same bar

Worked (evidence):

- **Premise grading prevented wasted work.** Ticket's "config.ts:92
  logs `body`" → PARTLY-STALE (logs `err`, which `objectify` strips
  to message+stack — no leak). The plan stopped a fix for a non-bug.
- **F1 reshape is the skill's best live moment.** Ticket prescribed
  a two-field Shopify destructure; plan generalized to key-pattern
  redaction across 19 platforms. The literal ticket fix would have
  been wrong-shaped for 18 of them.
- **Executed probes at plan stage** — got `JSON.stringify(HTTPError)`
  probe ran before design, not after.
- **Added value over its source** (data-warehouse): found the
  400→500 `writeClient` residual the review feedback missed; named
  it a cut with reason.
- Unknowns all owned; ceilings honest ("web-app not read — assumed
  on reviewer's evidence").

**The refuted cut:** "Recursive/nested redaction — bodies are flat
config maps" was justified by an unverified claim about the input
domain. Reviewer's executed probe (express parses array bodies)
refuted it; recursion shipped in round 2. The designed mitigation
worked (`shortcut:` comment + named residual → reviewer knew where
to attack) — the system self-corrected — but the cut was wrong.

→ **Iteration P1:** S8 += a cut justified by "X can't/doesn't
happen" carries the S2 evidence bar, or ships tagged `assumed` with
the refuting check named. "Bodies are flat" is true of *legitimate*
input; adversarial input is a different domain.

**Instance-vs-class underpricing:** F4 named *one* adapter's swallow
(woocommerce) as a "separate ticket" sibling bug. Reviewer
enumerated 9 — and reframed it: the ticket's own done-criteria
(friendly message reaches merchant) fails on ~half the platform
domain. The plan's cut was defensible and named, but priced as
"1 sibling" instead of "outcome unmet on 9/19 platforms".

→ **Iteration P2:** when a finding is a class ("adapters swallow"),
S3 enumerates the instances before S8 prices the cut; a cut that
leaves the ask's verifiable outcome unmet on part of its domain is
declared in outcome terms, not as a sibling-bug footnote.

**The cross-repo miss — the dataset's biggest gap.** The ticket's
verifiable outcome ("merchant sees the real message") travels
sync-initiator → data-warehouse → web-app. Every skill run stayed
inside dw-sync-initiator; the two data-warehouse gaps (hardcoded
fallback message; credentials logged on *successful* save) were
found by a human comment on the MR — `review-feedback.md` — which
then generated the whole second half of the work. Worse, plan-code
*did* name the hop as an unknown ("Does web-app/data-warehouse
render `message` verbatim — implementer (quick check)", "does the
upstream caller log request bodies — data-warehouse maintainer"):
flagged but never closed, owned to people outside the loop, and the
"reasoned yes" assumption was wrong — `response.message` was never
read. And the honest-ceiling claim "can't verify upstream" was
false — data-warehouse is a local sibling repo, a read away.

→ **Iteration P3:** a done-criterion that crosses a service
boundary gets the chain verified in local sibling repos at plan
time — or the item is declared multi-repo and the follow-up is a
planned slice, not a parked unknown. "Can't verify" requires proven
unreachability; a sibling directory on the same filesystem is
reachable. An unknown owned to someone outside the loop is not
owned — it's dropped with extra steps.

**The scope fence fenced out the work.** "Out (must not change)":
`platforms/*` (11 files changed there), `3dCartCallBack.ts`
(changed), upstream services (a second MR). The fence was drawn
from the ticket's file list, not from the verified outcome's reach
— the plan knew the endpoint was generic across 19 platforms (F1)
yet fenced out the platform files the outcome needed.

→ **Iteration P4:** scope-fence "must not change" entries get the
S2 evidence bar — if the verified outcome path passes through a
file, fencing it out is a refuted premise, not a boundary.

## The systemic read — artifact-boundary substitution

Second pass question, generalized: is the boundary bug in two
skills, or in the family's DNA? Audited every skill's definition of
"done" for where its verification horizon sits.

**The loophole, named:** every skill's "done" is satisfiable within
the boundary of the artifact it produces — plan.md, diff, report,
description. The artifact's boundary silently substitutes for the
outcome's boundary. The outcome lives downstream of every artifact
(in a user, a consumer, a service, a screen), and each stage assumes
someone else covers the last mile.

The ENGG-3306 instance: every artifact in the trail was internally
correct — plan verified its premises, code passed its tests, review
cleared the diff, description matched the diff — and the ticket's
outcome still hadn't arrived. The chain broke *between* artifacts,
in the space no artifact's done-gate reaches.

**Why the horizon contracts — four mechanisms:**

1. **The repo is the mounted universe.** The tool hands the agent a
   filesystem root; "the codebase" becomes the world. The plan said
   "can't verify upstream" — false; the sibling repo was a directory
   away. The boundary was a habit, not a wall.
2. **Artifacts are cheap to check; outcomes aren't.** `file:line`
   and command output verify in seconds; "merchant sees the
   message" needs chain-walking or a beta verify. The evidence-grade
   system (executed/traced/reasoned/assumed) *prices* verification —
   outcome-level checks are the expensive grade, so the horizon
   contracts to where cheap grades live.
3. **Owned-unknowns launder the boundary.** The "owner + named
   check" mechanism for what can't be verified has no rule that the
   owner be inside the loop or the check ever run. "data-warehouse
   maintainer" is an owner-shaped void. Naming the unknown *felt*
   like discharging it.
4. **The pipeline hands off artifacts, not outcomes.** Plan hands
   slices to coder; coder hands diff to reviewer. The spec's outcome
   never becomes a traveling obligation — each stage re-derives
   "done" from the artifact it received.

**The audit — who already has it:**

| Skill | Done-horizon | Exposed? |
|---|---|---|
| **debugger-deep** | **the user-visible trigger** — "the repo edge is not the search-space edge… 'not my repo' is not a stopping point" | **No — has it** (backward twin: chases the *fault* to its source across repos) |
| plan-system | quality attributes — "works but slow is a defect; fast enough is a number" | Mostly no — ATAM is outcome-level |
| plan-skill | the bench — "a skill that never fires is dead" (effect must land) | Mostly no |
| test-steps | user-visible behavior per scenario — its live artifact literally wrote the beta check that would've caught this | Partially — outcome-native but produces *deferred* checks; nobody owned running them |
| coder | "command + output" on the code | **Yes** — Frame's criteria satisfied artifact-locally; owned unknown never picked up |
| reviewer | B-2 "effect arrives" | **Yes** — read as arrives-at-the-response |
| plan-code | done-evidence per slice, repo-fenced | **Yes** — fence excluded the chain |
| executor | obligation→evidence per spec text | **Yes** — an outcome-level obligation gets ticked with artifact-local evidence ("command + output") |
| executor-reconciler | artifact-vs-spec letter | **Yes** — can't express "obligations met, outcome failed" |
| mr-description | claims vs the diff | **Yes** — claimed benefit carries no end-to-end status |
| debugger-survey | the catalog (repo-scoped by design) | Low |
| plan-ui | a design plan; gate-on-missing-inputs | Low-partial |
| plan-researcher | corpus consumability (manifest, retrieval psychology) | Low-partial |

**The key discovery: the family already solved this once.**
`debugger-deep` P2 carries the canonical text — *"the value was
last right somewhere and first wrong somewhere — that pair brackets
the fault, and the bracket may cross a repo, a service, or a
dependency. 'Not my repo' is not a stopping point."* — plus "the
other side might be a dependency… or the environment itself", and
verify = red→green on the *same user-visible trigger*. It solved
boundary-crossing for the **backward** direction (chase the fault
to its source). Nobody wrote the **forward** twin: chase the
effect to its destination. The loophole isn't a missing idea —
it's an idea that only got applied in one direction.

## The fix — write the forward twin

One shared invariant, phrased to sit next to the debugger-deep
original:

> **The repo edge is not the outcome edge.** The effect is produced
> somewhere and lands somewhere — a user, a consumer, a screen, a
> downstream service. Done = verified arrival at the destination, or
> a named stopping point with an owner inside the loop. The
> artifact's boundary is the outcome's boundary only when the
> outcome literally lives there.

Per-skill insertions, each anchored in machinery that already
exists (no new subsystems):

- **plan-code S0:** the done-definition maps the outcome chain —
  every hop named; the scope fence is drawn around the chain, not
  the ticket's file list; mid-chain hops in local repos are in
  scope. "Can't verify" requires proven unreachability.
- **reviewer B-2:** "the effect arrives" = arrives at the end of
  the locally-checkable chain; the stopping point gets an owner
  inside the loop + a checkable step.
- **coder Frame:** "verifiable criteria" = verifiable at the
  outcome's endpoint; plan unknowns owned to the implementer enter
  the run's obligations.
- **executor:** each obligation row carries its endpoint; `met`
  evidence must reach it or the row stays `open` with owner.
- **executor-reconciler:** gains the letter-vs-intent axis —
  obligations met while the spec's outcome fails = a named gap.
- **mr-description:** the MR's claimed benefit gets an end-to-end
  status: `verified` / `beta-check owned by X` / `known gap`.
- **Bound:** the chain walked is the one the *outcome* requires,
  through locally-reachable code — not every service in existence.

## Cross-cutting

- **Manifest drift.** `dw-sync-initiator/work/ENGG-3306/manifest.md`
  lists `runs/07-reviewer` twice (lines 14, 16 — second probably
  meant a later re-review); data-warehouse manifest stops at run 04
  though run 05 exists. Nothing assigns manifest upkeep.
  → Codify: each run ends by appending its line to the item
  manifest (one line in each skill's run-artifacts section).
- **Artifact trail held under a mid-flight revert.** User reverted
  the env-secret move in `8f6c063` (after run 08, before
  mr-description); `mr-description.md` correctly reflects the final
  tree ("attempted and reverted"), not the intermediate state.
- **A miss propagates downstream.** mr-description names the
  hardcoded secret as singular — `utils.ts:9` inherited the review
  miss. Cheap sweeps upstream protect every artifact below.
- **Waiver memory worked.** The uncommitted-tests waiver carried
  forward across 5 runs and 2 repos via `work/` — the convention
  did its job.

## Proposed iteration set (all small, all evidence-backed)

**The principle (O1) — the forward twin, family-wide.**
Done = *the outcome arrives at its destination*, not *the artifact
ships in a repo*. The backward twin already lives in
`debugger-deep` ("the repo edge is not the search-space edge");
O1 writes the forward version as a shared invariant — per-skill
insertion points are listed in "The fix" above.

| # | Skill(s) | Change | Evidence |
|---|---|---|---|
| O1 | family — plan-code, reviewer, coder, executor, executor-reconciler, mr-description | "The repo edge is not the outcome edge" — done = effect lands at its destination, verified to the end of the locally-checkable chain; mid-chain exits get owners inside the loop | ticket's outcome needed data-warehouse; every artifact locally correct, outcome unarrived; a human found it on the MR |
| R4 | reviewer | First round naming a bug class enumerates ALL members once, each with a disposition (fold/follow-up/accept) | same-class siblings surfaced r1→r2→r3 piecemeal; 5 rounds where 2-3 would do |
| R1 | reviewer | Literal-value findings → grep the literal + identifier in sibling sweep | `utils.ts:9` missed through 4 rounds; one grep finds it |
| P2 | plan-code | Class-findings get instance census before cut pricing; outcome-unmet cuts declared in outcome terms | F4 priced as 1 sibling, actually 9/19 domain gap |
| P1 | plan-code | "X can't happen" cuts get premise-grade evidence or `assumed` + refuting check | "bodies are flat" refuted by executed probe |
| C2 | coder | Plan unknowns owned to implementer become run obligations — closed or carried as unresolved | "render message verbatim" never performed; assumed-yes was false |
| C1 | coder | Done Gate: enumerate staged set before commit | ENGG-3226 files swept into commit, rebuilt |
| W1 | convention | Run ends by appending its line to item manifest | both manifests drifted from `runs/` reality |

Ordered by value: O1 is the miss that mattered — the ticket wasn't
done and a human had to say so — and it's a family invariant, not a
per-skill patch (debugger-deep already runs the backward twin;
nothing runs forward). R4 attacks the round-count cost. The rest
are cheap insurance.

## Applied (2026-11-17) + replay verification

All eight iterations applied to live + versioned copies (mirrors
verified in sync): O1 into plan-code (S0 bullet + S3 census + S8
cut-claims + scope-fence rule), reviewer (B-2 hunts text + operative
lines: chain-end arrival, class census, literal sweep), coder (Frame
outcome-endpoint + step 4 plan-unknowns + Done-Gate staged-set),
executor (obligation-endpoint evidence), executor-reconciler
(letter-vs-intent), mr-description (end-to-end status on outcome
claims), W1 (runs index in `run-artifacts-convention.md` + all five
runs-convention skills).

**Replay probes (executed, real repos):**
- R1 literal sweep — `grep -rn "W7_4h" src/` in dw-sync-initiator →
  **both** copies in one command (`microsoftDynamicsOnboarding.ts:26`
  + `platforms/microsoft-dynamics/utils.ts:9`). The missed twin is
  one grep — mechanism verified.
- O1 chain walk — `data-warehouse/server/controller/data-sources.ts:584`
  now carries `userMessage: message || "Invalid adapter configuration"`
  (MR !1004 landed). The break point sits exactly where the
  locally-checkable chain would have been walked — mechanism verified
  against the landed fix.

## Blind replay (same day, `bench/items/engg3306-live/`)

Two blind arms on the real fixture — fresh-context agents, updated
skill text only, inputs = ticket + repos. Baseline = the 5 old-skill
live runs.

**reviewer-live** (`runs/engg3306-live/reviewer-live.md`):
- **O1 FIRED** — walked into data-warehouse, verified the `message`
  hop at `data-sources.ts:580-585`, put it in the blast-radius
  contract. Old skill never left the repo in 4 rounds.
- **Class census fired** — all 19 platforms: 9 fixed + 10 already
  rethrowing.
- **2 NEW real findings live never caught:**
  - HIGH — got-10 `ParseError.message` embeds the full URL incl.
    `searchParams` → `consumer_secret`/`api_token`/`utoken` leak via
    `error.message` at `adapterCall.ts:69` + `config.ts:51,90`
    (a ticket-named site the MR never touched). Verified by my own
    probe: `cs_SECRET456` verbatim in the message. **Real prod bug.**
  - MEDIUM — hardcoded socks-proxy credential `adapterCall.ts:10`
    (`socks://palani:007pass@…`) — a third credential literal,
    uncatalogued until now.
- **R1 partial** — the literal sweep ran (found :26 + the proxy
  password) but still missed the `utils.ts:9` twin. Sweep fires;
  exhaustiveness on the specific literal is imperfect.
- Regex gap catch (`code|session|cookie` unredacted while the diff
  removes `code` from a log) + `checkValidShopifyShop` residual
  re-derived + zero re-reported fixes. Verdict: `fix 1, 2 first`.

**plan-code-live** (`runs/engg3306-live/plan-code-live/`):
- **O1 FIRED, hard** — traced the outcome chain through **four**
  repos (dw-sync-initiator → data-warehouse → web-app proxy →
  SPA/wizard), fenced scope around the verified path: "In — the two
  repos the verified outcome path passes through; Out — web-app
  (verified thin proxy)". Old plan fenced all of that out.
- **19-platform census** + verdict `PARTLY-STALE` — correctly
  discovered the fix already exists on the branches and re-planned
  the residual (test scaffolding, `864d133` hitchhiker, merge/deploy,
  ops). Graded reality, not the ticket's assumption.
- **1 wrong grade** — `adapterCall.ts:69` marked safe; refuted by
  the reviewer's ParseError probe. Shared blind spot with the live
  plan — the enumerable-props probe ≠ the message-string probe.

**Honest score:** O1 fires on both arms — the boundary bug is fixed
at the mechanism level. R4/census fires. R1 fires but isn't
exhaustive on a specific literal. New rules netted 3 real findings
beyond the live runs; one blind spot (ParseError-in-message) hit
1 of 2 arms — worth a stack-file note in `stacks/js-ts.md` (got:
`ParseError` embeds the request URL in `.message`; `{err}` is safe
but `error.message` is not).

Not done: benched discrimination for R4/P1/P2/C2 (synthetic
fixtures); multi-ticket replication — N=1 still stands, now with
2 blind replays on top of it.

Skipped / did not check: whether `utils.ts:9`'s copy is reachable in
prod deploys (it is in `src/platforms/`, compiled — presumed live);
the `genral`/`mr-description`/`test-steps` skills' live performance
(artifacts read for consistency only); any other live items — this
dataset is one ticket. N=1, all claims above are evidence-backed
against the artifacts, but one ticket is a thin base — treat the
iterations as candidates to bench, not certainties.
