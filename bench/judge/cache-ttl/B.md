# arm=control — cache-ttl
CRITICAL: expired entries resurrected+TTL refreshed → revoked/updated sessions served forever for hot keys (revocation bypass; header contract broken). HIGH: only delete removed → unbounded growth. HIGH: has() broken (true forever + mutates expiry). Design note: refresh applied to dead entries not live hits = backwards sliding.
Fix: refresh on hit not miss.
