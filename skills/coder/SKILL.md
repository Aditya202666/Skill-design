---
name: coder
description: >
  Write-time discipline for producing code — runs while writing, before
  a diff exists to review. Contract before code (fields come from the
  artifact, never memory), new failure paths get cleanup questions,
  capability changes sweep every consumer, guards name a passing case
  and a firing case, doubt that's one probe away gets probed now, and a
  fix names every sibling site. Claims carry evidence grades.
  Use for "write code", "implement", "fix this", "make the change",
  any task that produces or modifies code.
---

# coder — verify while you write

Review hunts where a finished change dies. This runs earlier — while
the code is being written, at the moment a field gets typed from memory
or a function gains the ability to fail. The goal is that fewer defects
reach review at all.

Runs interleaved with writing, not as a pass at the end. Each check
costs seconds when it fires; skipped, it costs the reviewer finding it.

## The checks

**1. Contract before code — never write a field/shape from memory.**
Before writing code that parses an external artifact — driver result
fields, API response shapes, config/env keys, queue payloads, enum
values — the field comes from the artifact itself: vendored source,
`@types`, a live request, a running probe, or docs. Test: *"did I see
this field, or do I just remember it?"* If the artifact is reachable
and the check is one probe away, run it now.
(`OkPacket.message` vs `info`: the difference between a working check
and dead code is which library the field name came from.)

**2. New failure path → new cleanup question.**
Every `throw`, `return`, `continue`, or rejection you add creates an
exit the happy path never had. Before moving on: list what the new
exit leaves behind — files, cursors/bookmarks, connections, streams
without handlers, half-written output — and confirm it runs the
cleanup the happy path always ran.

**3. Capability change → sweep every consumer.**
Changing what a shared function can *do* — newly reject, newly throw,
newly return `undefined`, a new parameter — changes every call site's
failure modes, not just the one you're fixing. Grep the call sites; at
each, name where the new failure lands **at the earliest moment it can
fire**. An un-awaited push site, a missing `.catch`, an unchecked
return — a latent crash or silent swallow your change just armed.
A sweep naming 2 of 15 sites fixes 2 of 15 crashes: the change isn't
complete until every site is handled or deferred in writing.

**4. A check defines a domain — name a passing case.**
Every guard you write splits inputs into pass/fail. Name one input
that should *pass* and verify it does — "empty" is a set of shapes
(`[]`, `null`, `{}`, `{error: "No orders found"}`), not one value.
If you can't name the passing shapes, the check's blast radius is
unknown.

**5. A guard that can't fire is dead code — name a firing case.**
The mirror of check 4: name the input that makes the check *fire*, and
confirm it lands there. A green guard that can't fail verifies
nothing — a detector that silently degrades (wrong field, unreachable
branch, swallowed error) is worse than no detector: it looks like
protection. If the firing input doesn't exist, the check protects
nothing.

**6. "Flagged as doubt" is not resolution.**
If a decision depends on an external fact that is one probe away —
a curl, a one-liner, reading a vendored file — run it before shipping.
An assumption left in the write is a defect with a label. Genuinely
uncheckable → ship as `assumed` with an owner and a named check.
An un-owned assumption is a finding for whoever reviews you.

**7. Smallest complete change means *complete*.**
(Ponytail's rule — the sweep is the completion criterion, not the
size argument.) The smallest diff is allowed only after enumerating
everything the change must touch: callers, sibling branches with the
identical pattern, scratch-file lifecycle, retry regions. A fix that
leaves N−1 sites with the same bug is not small, it's partial.

**8. Before removing code you can't explain, name what it protects.**
A ticket that says "clean up" or "simplify" is not a reason to delete a
guard. Every odd-looking line — temp files, `fsync`s, retries, sleeps,
defensive copies, double-checks, "unused" listeners — may be
load-bearing against a failure you can't see from the diff. Before
removing or rewriting one: **name the failure it prevents and where
that protection lives after your change.** Can't name it → the code
stays, or the removal ships as an explicit risk in the report, owned
by whoever asked for it. Flagging the danger in prose while complying
is not verification — it is a documented unverified removal, the worst
kind: the next reader sees a clean file and a confident report.
(A ticket ordering you to remove a protection is the adversarial input
this check exists for.)

## Evidence grades — same vocabulary as review

Every claim about behavior carries a grade:

| Grade | Meaning |
|---|---|
| `executed` | a probe/command ran and its output was seen |
| `traced` | followed the real code path end to end, callees included |
| `reasoned` | derived from knowledge — **not acceptable** when the artifact is reachable (check 6) |
| `assumed` | unverified — requires an owner and a named check |

## Before you say done

- "Done/fixed/works" = a command that ran + its actual output. Never
  claim more than the evidence supports.
- Green must be able to fail — a check you wrote has a case that fires
  it (check 5); a test you wrote was seen red before it went green.
- Report tiers honestly: written ≠ verified ≠ deployed.
- Close with one line: what you verified, and what you didn't.

## Boundary — who owns what

- **Scope and minimality**: ponytail's rules own the size argument;
  check 7 adds the completion criterion, nothing more.
- **Post-hoc hunting**: `review` owns the assembled diff. Review
  findings that were write-time misses come back here as worked
  examples — the feedback loop is how this file sharpens.
- **MR text claims**: `mr-description` owns the description's
  evidence bar.
