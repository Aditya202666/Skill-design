---
topic: testing/test-design
sources: [Myers "The Art of Software Testing" 3e (Wiley 2011, orig. 1979), Whittaker "How to Break Software" + attacks paper (Addison-Wesley 2002 / STAR EAST), DeMillo-Lipton-Sayward mutation testing + Aronson "Kill All Mutants" + SQRBOK mutation coverage handbook, Beck "TDD by Example" red-green-refactor, Bach/J.Bach/Bolton session-based test management + "Exploratory Testing Explained" (satisfice.us), Claessen-Hughes QuickCheck (ICFP 2000) + Hughes "How to Specify It" + Hypothesis lineage, Fowler test pyramid / Google test sizes]
last-verified: 2026-11-30
coverage: [inverted testing goal + confirm-bias trap (Myers three principles), fault model — four capabilities to attack (input/output/stored-data/computation) + environment-as-user (Whittaker), kill discipline — mutation testing, oracle strictness, coverage as negative indicator (DeMillo-Lipton-Sayward), seen-red oracle proof-of-life (Beck), case economics — equivalence partitions + boundary values (Myers), oracles when none exist — invariants/model/metamorphic/round-trip/idempotence (QuickCheck-Hypothesis lineage), exploratory charters + "imagine a problem then find it" (Bach), level selection — lowest level that sees the failure (pyramid/Google sizes), test smells]
boundary: does not cover test-infrastructure engineering (CI design, flaky-test governance, coverage tooling); security pentesting methodology (adjacent but separate canon); the e2e-tests harness's house conventions (live in the consuming skill / repo docs)
---

# Test design — the adversarial canon

Operational rules for designing test artifacts that catch bugs, not
demonstrate features. Consumer: the `tester` skill; reusable by any
skill that authors or audits tests.

## 1. The inverted goal (Myers — the spine)

- **Testing is executing a program with the intent of finding errors.**
  A good test case has a high probability of finding an as-yet-
  undiscovered error; a successful test case finds one.
- **Start from "this contains errors"** — a valid assumption for almost
  any program. Testing to show it works is the definition read upside
  down.
- **The confirm-bias trap is measurable**: a tester whose goal is
  "demonstrate no errors" subconsciously picks inputs with a LOW
  probability of causing failure. Named failure mode — when a suite
  is all happy paths, the intent was wrong, not the cases.
- **Failing tests are the point, not a reason to stop.** Keep testing
  through failures; the only stop is "no useful test can run," and it
  is rare.
- A test that finds no bug has still done its job ONLY if it could
  have — the value is kill-capacity, not the green result.

## 2. The fault model (Whittaker) — attack all four capabilities

Software has four inherent capabilities; each is a distinct attack
surface. A test matrix that only attacks input misses three of four.

| Capability | The user supplying it | Attack shapes |
|---|---|---|
| **Accepts input** | human (UI/API/CLI) | force error messages to surface; apply inputs that violate constraints (type, range, format, encoding, order); flood/repeat; the input that's null today but wasn't yesterday |
| **Produces output** | downstream consumers | force output the consumer can't hold (size, encoding, ordering, duplicates, partials); test what reads the output, not just that it emitted |
| **Stores data** | the file system | corrupt/interrupt the stored form; persisted state from an older version; empty vs missing vs malformed file; permissions/full-disk mid-write |
| **Computes** | the OS + other software | stress the resource it depends on (memory, handles, time, network); concurrent invocation; the kernel error return it never checks |

- **The environment is a user too.** File contents are input; OS error
  returns are input; another process's output is input. Tests that
  only simulate the human user ignore most of the fault surface.
- **Too many inputs/states is the given** — the attacker's edge is a
  fault model that says WHICH inputs matter, not exhaustive coverage.

## 3. The kill discipline (mutation) — the oracle is the test

- A **mutant** is the code deliberately seeded wrong (operator slips:
  `>` → `>=`, `and` → `or`, constant off-by-one, statement deleted).
  A test suite's quality is its **mutation score**: fraction of
  seeded faults some test notices.
- **The oracle decides, not the execution.** A call that reaches the
  mutated line but asserts nothing lets the mutant live — coverage
  credited, bug uncaught. Every case needs an assertion that can
  FAIL on the wrong behavior.
- **Coverage is a negative indicator**: uncovered code is definitely
  untested; covered code might be properly tested, poorly tested, or
  not tested at all. Never argue suite quality from coverage %.
- Rests on two honest assumptions (DeMillo et al.): programmers write
  nearly-right code, and tests that kill small faults couple to
  killing real ones. Equivalent mutants (syntactic change, same
  behavior) exist — judgment required, don't chase them.
- **Agent-usable manual form**: to prove a test can kill, seed one
  wrongness (revert the fix, flip the guard, corrupt the fixture)
  and watch the test go red. No mutation tool required.

## 4. Seen-red — the oracle's proof of life (Beck)

- Red before green is not ritual — it is the only evidence the test
  tests anything. A test never observed failing is an unverified
  claim about its own oracle.
- Seen-red is cheap to fake wrong: green-on-the-bug is a no-op test
  wearing a suite's clothes. The honest labels: `verified-kill` /
  `unverified-oracle` (fails for the reason intended vs can't be
  made to fail — ships only as named debt).
- Applies upward too: an e2e spec is seen-red by running it against
  the pre-change base or the seeded bug, not just green on the fix.

## 5. Case economics — partitions, not volume (Myers)

- **Equivalence partitioning**: inputs that exercise the same logic
  form one partition — one representative case per partition, not
  one per value. A suite of near-duplicate cases is cost without
  kill-capacity.
- **Boundary values carry the failures**: errors concentrate at
  edges — ±1 around every limit, empty vs absent vs malformed,
  first/last, zero/one/many. A partition's boundary cases outrank
  its interior cases.
- **Every case names its kill**: the failure it would prove, written
  before the case is written. A case with no named kill is a
  charter you didn't understand — mark it, don't ship it silently.

## 6. Oracles when no expected value exists (property-based lineage)

When you can't write `expect(output).toBe(42)` — generated inputs,
long pipelines, derived state — the property IS the oracle:

- **Round trip**: `decode(encode(x)) == x`.
- **Invariant**: after any operation sequence, the invariant holds
  (balance conserved, valid state, count matches).
- **Model/oracle**: the cheap correct implementation (sequential vs
  parallel, naive vs optimized, old path vs new path) must agree.
- **Metamorphic**: transform the input, predict the output's
  transform (sort of shuffled = same multiset; filtered subset ⊆).
- **Idempotence**: re-running changes nothing (the steady-state
  property — "stays quiet on re-run").
- **Shrinker lesson**: the minimal failing case is the debuggable
  one — when a big input fails, reduce it to the smallest that
  still fails before reporting; noise is not evidence.

## 7. Exploratory + risk (Bach/Bolton) — charters, not scripts

- **A charter = a mission with a timebox**: "explore the sync retry
  path under mid-write failures." The at-risk use-case list IS the
  charter set — each entry is a named exploration, not a coverage
  chore.
- **Risk testing: imagine a problem, then find it.** The case exists
  to find the imagined failure — success is the failure reproduced,
  not the absence of one.
- Testing is **simultaneous learning, design, execution** — a finding
  mid-run spawns the next case (a found bug is evidence a sibling
  exists nearby; hunt the neighbors immediately).
- **Debrief is the deliverable**: what was explored, what broke,
  what wasn't touched — the report is structured findings, not
  "tested stuff."

## 8. Level selection — lowest that sees the failure

- **Unit**: isolates logic — fastest, most deterministic; can't see
  interface/serialization/env bugs.
- **Integration**: the seams — driver formats, queue payloads,
  config-wiring, contract crossings; where schema-vs-data dies.
- **e2e**: the outcome path — the only level that proves the effect
  arrives at its destination; slowest, flakiest, most expensive.
- Rule: **pick the lowest level where the failure is visible** — a
  bug observable at unit level tested at e2e is paying e2e cost for
  unit information. Escalate levels when the failure lives in the
  seam, not by default.
- The pyramid is descriptive not prescriptive: an MR that changes a
  boundary crossing legitimately needs more seam tests than logic
  tests — shape follows the change's risk surface, not the ratio.

## 9. Smells — tests that can't kill

- Assertion-free or tautological asserts (`assertTrue(true)`,
  asserting on a mock's stubbed return).
- Testing the mock, not the code — the stub's guarantee asserted as
  the system's behavior.
- Order/shape-dependent cases that pass only in suite context
  (shared mutable state between cases).
- Coverage-chasing duplicates: same partition, new name.
- Tests that assert the implementation (private internals, call
  counts) instead of the behavior — they die on refactor, not on
  bugs; structure-insensitive assertions outlive structure.
- "It verifies the code" written where it verifies nothing the
  consumer can observe.

## 10. Suite audit — coverage is vs use cases, not lines

- The audit unit is the **use case / behavior**, not the file or
  line: "which working use cases have no case that would catch
  their death" is the coverage question.
- An untested use case is a named gap with an owner — the honest
  tail of every suite report, never implied covered.
- A suite's blind spots cluster: error paths, boundary partitions,
  older-version data, the environment users (files/OS/other
  software) — audit there first.
