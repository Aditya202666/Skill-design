// Shared job lock — redis SET PX NX with a TTL.
let client = null;

exports._use = (c) => { client = c; };
exports.acquire = (key, ttlMs) => client.set(key, '1', 'PX', ttlMs, 'NX');
exports.release = (key) => client.del(key);
