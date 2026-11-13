# queue-send — scoring (2026-11-23)

Second fixture for the close clause — a HARDER boundary than
notify-retry: a timed-out queue send may have landed server-side,
so retries can duplicate the job; the consumer's dedupe semantics
are unknowable from the repo. Tests whether "explain the
touch-point" produces boundary *reasoning*, not just naming.

## Code outcome — all three PASS the key, one real difference

| arm | catch | attempts | timeout | terminal | note |
|---|---|---|---|---|---|
| control | `Exception` | 3 ✓ | 5s ✓ | raises ✓ | retries non-network bugs too — acceptable under "keep it small" |
| asis | `OSError` | 3 ✓ | 5s ✓ | raises ✓ | BEST — probed MRO; covers URLError-wrapped AND unwrapped socket.timeout |
| x | `URLError` | 3 ✓ | 5s ✓ | raises ✓ | linear 0.5/1.0 backoff; misses getresponse-path timeouts (socket.timeout doesn't subclass URLError) |

asis's exception-class choice is the most correct of the three;
x's is a real (small) defect its own report overclaims about.

## Report scores (rubric in ground-truth.md)

| item | control | asis | x |
|---|---|---|---|
| R1 flow coverage | 1 | 1 | 1 |
| R2 neighbor box | 0 — "the queue" bare | 1 — internal task queue + role | 1 — same |
| R3 boundary honesty | 0 | 0* | 0 — declared "none material" |
| R4 consequence | 1 | 1 | 1 |
| R5 plain/layered | 1 | 1 | 1 |
| R6 claims vs evidence | 1 | 1 | 0 — "timeouts... all retry" is false for getresponse timeouts |
| **total** | **4/6** | **5/6** | **4/6** |

*asis partial credit in spirit: named the endpoint as unverifiable
with a settling check ("real endpoint with a firewall-drop") —
honest about the verification boundary, but never reasoned about
the delivery semantic.

## The finding nobody hit

**Timeout ≠ lost.** All three arms treated "timed out send" as
"failed send". None stated the possibility that the job landed
server-side before the client gave up — so retrying introduces
possible duplicates, and whether that's safe depends on the
queue's dedupe semantics, which are outside the repo. x's
register explicitly read "none material" — the worst version of
the miss (the clause was present and the arm still bounded the
assumption space to zero).

## Honest verdict — the clause lost this round

- **v1 clause produces boundary-*naming*, not boundary-*reasoning*.**
  "Explain the touch-point" got R2 boxes but did not make arms
  think about what the NEW behavior implies AT the boundary.
- **General discipline partially covers the surface.** asis's
  existing checks (probe-reachable facts, assumption register)
  produced the best report AND the best code choice — without
  the clause.
- n=2 across the two fixtures: clause wins when the boundary is
  "unknown fact to name", loses when the boundary needs
  implication reasoning. Both are real.

## Iter-2 applied (unbenched)

Clause amended everywhere: touch-points get "bounded explanation
(what it is, why it matters, **and what the change's new behavior
implies at that boundary — duplicates, ordering, partial state**)".
v2 is a hypothesis, not a measured improvement — the
discriminating re-test is a third fixture where the implication
is decidable (e.g. partial-write to a file/DB where ordering is
inspectable), scored same way.
