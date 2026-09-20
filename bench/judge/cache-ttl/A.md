# arm=review — cache-ttl
BLOCKER·evidence: get() can never miss — expired key → TTL refreshed + stale returned → ttlMs dead code; revoked/updated sessions served indefinitely (caller never refetches). MEDIUM·evidence: only delete removed → monotonic map growth. has() true-forever folded in.
Full hunt table fired incl. A-2 steady-state ("stale key never self-heals"), B-2 purpose FAIL, P-1 parity.
