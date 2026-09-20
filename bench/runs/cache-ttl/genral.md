# arm=genral — cache-ttl
HIGH 1: stale serve + indefinite renewal of hot keys → revoked sessions served, cache becomes source of truth (header contract). HIGH 2: unbounded map growth (only eviction path removed). MEDIUM 3: has() mutates + returns true on expired.
Fix: sliding TTL on live hit + delete on expiry.
