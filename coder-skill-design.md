# Coder skill — design and rationale

## Why this exists

Round-2 evidence (ENGG-3248 / ENGG-3246, post-TL review): three of four
escaped defects were **introduced while writing fixes**, not while
reviewing them — `info` vs `message` (wrote the mysql2 field name into a
mysqljs codebase), `{error:"No orders found"}` (wrote a guard against an
API shape never probed, while the URL+token sat in-repo), and the
unhandledRejection sweep (made a shared function able to reject without
sweeping its consumers). The fourth (append-accumulation) was my new
`throw` skipping the cleanup the happy path always ran.

The team's actual flow today: **Devin writes → TL reviews → TL finds
writing-phase errors.** The review skill hunts where changes die — but it
runs *after* the code exists, and by then the writer already believes it
works. A coder skill is the **first gate: it runs while writing**, before
the code is reviewable. It is not a second review skill — it's
write-time discipline made explicit.

Scope: small. ~6 rules + an evidence label, invoked on any task that
writes or modifies code. It does not cover architecture, style, tests
policy, or MR text — those have their own homes.

## The skill (proposed `coding-checks`)

### When to run
Any turn that writes or edits production code. Runs *during* the change,
before "done" is claimed — not as a review pass at the end.

### The checks

**1. Contract before code — never write a field/shape from memory.**
Before writing code that parses an external artifact — driver result
fields (`OkPacket.message` vs `info`), API response shapes, config/env
keys, queue payloads, enum values — the field must come from **the real
artifact**: vendored source, `@types`, live request, running probe, or
the service's own docs. The test to apply while writing: *"did I see this
field, or do I just remember it?"* If the artifact is reachable and the
check is one probe away, the probe gets run now — not listed as an
assumption later.
*Evidence: `info`/`message`; `write()` returns boolean; `{error:"No
orders found"}`; every one of these was a field/shape written from memory.*

**2. New failure path → new cleanup question.**
Every `throw`, `return`, `continue`, or rejection you add creates an exit
path the happy path never had. Before moving on, list what the new exit
leaves behind: files, scratch files, cursors/bookmarks, connections,
streams without handlers, half-written output, flags. Then check the
cleanup that the happy path always ran — does the new exit run it too?
*Evidence: the `throw` after the row-count check skipped
`deleteFile(filePath)` → stale batch CSV survived → poisoned the retry
with doubled rows.*

**3. Capability change → sweep every consumer.**
Changing what a shared function can *do* — newly reject, newly throw,
newly return `undefined`, new parameter — changes every call site's
failure modes, not just the one you're fixing. Grep the call sites; for
each, name where the new failure lands **at the earliest moment it can
fire**. An un-awaited push site, a missing `.catch`, an unchecked return —
each is a latent crash or silent swallow your change just armed.
*Evidence: `writeDataToFile` made rejections real → 15 push sites gained
an unhandledRejection window; TL found it in two, the other ~13 are the
same crash waiting.*

**4. A check defines a domain — name a passing case.**
Every guard/check you write splits inputs into pass/fail. Before
committing, name one input that should *pass* it and verify it does —
"empty" is a set of shapes (`[]`, `null`, `{}`, `{"error":"No orders
found"}`), not one value. If you can't name the passing shapes, the
check's blast radius is unknown.
*Evidence: the non-array throw failed every quiet date because the API's
empty marker is `{error:...}` — an input that should have passed was in
the throw domain.*

**5. "Flagged as doubt" is not resolution.**
If a decision depends on an external fact that is one probe away — a
curl, a node one-liner, reading a vendored file — run it before shipping.
An assumption left in the write is a defect with a label. If it genuinely
can't be checked, it must carry an owner and a named check.
*Evidence: CBD response shape was "flagged as open doubt" and shipped;
TL's one curl found the regression.*

**6. Smallest complete change means *complete*.**
(from ponytail, kept because it failed this week) The smallest diff is
only allowed after you've enumerated everything the change must touch —
callers, sibling branches with the identical pattern, scratch-file
lifecycle, retry regions. A fix that leaves 15 sibling sites with the
same bug is not small, it's partial.
*Evidence: TL scoped the unhandledRejection to two branches; the identical
crash exists in ~15 — the fix isn't complete until the sweep is done or
explicitly deferred.*

### Evidence label
When claiming a behavior is fixed/verified, tag it: **seen** (ran/read
the artifact), **traced** (followed the code end to end), or **assumed**
(reasoned, unverified). A "seen" on the failing input beats a hundred
"looks right". This is the same label the review skill uses — one
vocabulary across write-time and review-time.

## Deliberately out of scope

- Architecture/design review, naming, style — existing review skill and
  linters own that.
- Test policy (whether tests are written) — repo decision, not this skill.
- MR/PR text — `mr-description` skill owns it.
- Anything a linter/typecheck already catches — this is for the classes
  static checks can't see (wrong field name in a string, failure-mode
  composition, contract-by-memory).

## Relationship to the review skill

| Gate | Skill | Runs | Question |
|---|---|---|---|
| Write-time | `coding-checks` | while writing | "did I verify the contract, sweep the consumers, and check my new exits?" |
| Review-time | `review` | on the diff | "where does this change die?" |
| Claim-time | `mr-description` | on the description | "is every claim evidenced or labeled?" |

The goal for the coder skill is that the review finds **fewer, harder**
bugs — the TL should be finding what neither gate was built to see, not
re-finding write-time misses.

## Open questions

- Name: `coding-checks` vs `write-safe` — pick one; content identical.
- Enforcement: invoked per-write is soft; worth a project `AGENTS.md` line
  referencing it so it's ambient, not remembered.
- Whether rule 6's consumer-sweep belongs here or stays review-side —
  it's listed here because the sweep is *cheapest at write time* (the
  author still has the change in head), but it can live in both.
- Rule 5's owner+check format — reuse the review skill's "assumed: X,
  owner: Y, check: Z" or simplify?
