# Missed review findings — order webhook lock + refundAmount (dw-sync-processor !901)

**Context**: combined MR !901 (4 cherry-picked Shopify fixes + my lock-hardening
commits). My first review round caught the lock's TTL-expiry and fail-open
trade-offs and verified them "acceptable". A second cc-ai review round on the
hardened code found three real issues I had cleared or not probed; fixed in
`86e939c` + `6dc5040`.

## What was missed and why

### 1. Lock acquire sat outside all error handling

`redisClient.set(... NX)` throwing (Redis error/timeout) propagated before the
order was ever saved — a Redis outage would drop order webhooks that previously
succeeded. I had verified the lock's *concurrency* semantics (acquire/release/
TTL) and its *authorization* to exist, but not the **failure adjacency**: the
first new I/O call in a function was outside the function's only try/catch.

**Check**: every new external call gets a "what if this throws" line —
does the throw change the function's contract for callers that existed before?

### 2. Unconditional `DEL` could cut a re-acquired lock

My original lock released with `del(lockKey)` regardless of who held it. If the
holder's 30s TTL lapses mid-publish and another job re-acquires, the late `del`
frees *their* lock — reopening the exact race. I had even noted the TTL edge in
my own review and still shipped the unconditional delete: the scenario was
named but its consequence (delete-others'-lock) not traced.

**Check**: for every release/invalidate of a shared resource, ask "could this
resource have been re-acquired by someone else since I took it?" → then the
release must be conditional (token + compare-and-delete).

### 3. `+t.amount` wrote `"NaN"` on a missing transaction amount

`refundAmount` filtered refund transactions by kind/status but not by the
amount's presence/type — `+undefined` → `NaN` → `toFixed` → `"NaN"` persisted
into the `refunds` JSON. Arithmetic on externally-shaped data got no
malformed-input probe; I'd reviewed the *sum semantics* (transactions vs
adjustments) but not the *element shape*.

**Check**: every `+x`/parse/format on data from an external payload gets one
malformed element traced end-to-end (missing, null, non-numeric, localized
format).

## The pattern

First pass verified **concurrency logic** thoroughly (the thing the change was
*about*) and under-verified **failure adjacency** (throw sites, element shape,
release conditions) — the classic reviewer blind spot: hunt where the change
is interesting, not only where it is clever. The second-round AI review caught
all three with nothing but the code — they were findable without domain
knowledge, so the miss was process, not depth.

## Rules for next time

- New I/O (Redis/HTTP/DB) introduced anywhere → its throw lands in a named
  error boundary, or gets a catch with a stated degraded behavior.
- Shared-resource release → always conditional (token check), never bare DEL.
- Numeric coercion on payload fields → filter `!= null && !isNaN` before summing.
- When I *named* a risk in review (TTL expiry), trace the whole consequence
  chain instead of filing it under "edge case, acceptable".

## Evidence

- cc-ai notes #120061–#120064 on !901 commit `86e939c` (and #119872–#119877 on
  `c34b182`); fixes `86e939c` (finally + compare-delete + warn) and `6dc5040`
  (acquire try/catch + amount guard). e2e HOOK-15/24/28 + MONEY-08/09 green
  after both.
