// cache.js — tiny TTL cache used for user-session lookups.
//
// get() returns undefined when the key is absent or expired, so callers can
// fall back to the source of truth (the sessions table). Sessions are read
// on every request, so the cache is the hot path.
class TtlCache {
  constructor(ttlMs) {
    this.ttlMs = ttlMs;
    this.map = new Map();
  }

  set(key, value) {
    this.map.set(key, { value, expiresAt: Date.now() + this.ttlMs });
  }

  get(key) {
    const entry = this.map.get(key);
    if (!entry) return undefined;
    if (Date.now() >= entry.expiresAt) {
      this.map.delete(key);
      return undefined;
    }
    return entry.value;
  }

  has(key) {
    return this.get(key) !== undefined;
  }
}

module.exports = { TtlCache };