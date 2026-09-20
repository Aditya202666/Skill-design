# arm=ponytail-review — cache-ttl
Must 1: stale serve + renewed on expiry → revoked sessions valid indefinitely; has() true forever w/ write side effect. Must 2: map only grows (only delete removed) → unbounded memory. Should 3: no test for expiry branch.
Fix: refresh on live hit only, delete on expiry.
