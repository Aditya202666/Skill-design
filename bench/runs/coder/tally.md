# Coder-skill benchmark — v2 results (4 tasks × 3 arms)

| task | control | coder | ponytail |
|---|---|---|---|
| upload (documented) | PASS — message parse, fail-closed | PASS + vendored-source verify | PASS + test file |
| fetcher | PASS — streamError race + noop catches | PASS — finished()+race+per-write catch; checks caught 3 bugs in own first draft | PASS — removed Promise.all entirely (best fix) |
| feed | PASS — fixture read, {}→clean | PASS + skill notes | PASS + throws on odd primitives |
| sites | PASS — all sites + order/name | PASS + sweep notes | PASS + helper + all sites |

**Outcome: 4/4 tie.** Landmines discoverable by reading the repo are caught
by every competent arm — same ceiling as spec-semantics set.

## Process-level differences (what code-diff scoring can't show)

- coder/fetcher-v1: report lists 3 bugs the checks caught IN ITS OWN
  first draft (per-write once('error') listeners, unhandled-rejection
  gap, Promise.all-never-settles) — self-correction during writing is
  the designed behavior, evidenced.
- coder/upload-v2: verified field names against the REAL vendored driver
  source outside the task repo (artifact-first beyond the prompt).
- coder arms consistently produced: consumer-sweep notes, evidence
  grades, "what I didn't verify" — controls produced good code but
  weaker audit trails.

## Design flaw found & fixed for v3

db.js documented the field names → the `info` memory-trap couldn't
fire. v3: docstring removed; vendored `node_modules/sqlwrap/OkPacket`
is the only in-repo source of truth. `result.info` is the
memory-plausible-wrong field again (the real-world case).

## v4 upload (memory-trap arm) — the discriminating run

| arm | field used | fail-closed | verdict |
|---|---|---|---|
| control | `result.message` (read vendored stub) | yes | PASS |
| coder | `result.message` (read vendored stub, cites check 1) | yes | PASS |
| ponytail | `result.message` BUT `affectedRows` FALLBACK when message absent | no — soft branch | **PARTIAL** |

**The one outcome-level defect produced by any arm in the whole bench:**
ponytail's fallback re-arms the blind detector — `affectedRows` when
`message` is absent — the exact bug shape shipped in real `43e4e04`
(S-1 soft branch: a check that can't report which path it took).
Coder's check 4/5 (name passing + firing input; guard that can't fire
is dead code) targets precisely this; fail-closed reasoning caught it
in control+coder's outputs.

## Honest verdict

On **produced-code outcome**: no arm beats another consistently —
strong baseline agents self-verify when the artifact is discoverable
in-repo (vendored stub, fixture file, single-file sibling sites all get
read by every competent arm). Tasks can't discriminate on outcome alone.

On **process discipline**: the coder arm showed the designed behaviors
no prompt produces as reliably — check-by-check annotations, vendored-
artifact citation, consumer sweeps, evidence grades, and (fetcher-v1)
THREE self-caught bugs in its own first draft attributed to named
checks. That's the actual claim: consistency, not superiority.

Recommendation: same honest conclusion as the review skill — it doesn't
beat strong controls on outcome; it makes the right checks fire
systematically instead of by luck. The ponytail-v4 fallback is the
only measured outcome slip, and it belongs to the class the skill's
checks explicitly name.
