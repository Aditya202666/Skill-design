// Feed records for the same entity can arrive in any order.
// Each carries { id, payload, updatedAt: <unix ms> }.
// For each id, keep the version with the greatest updatedAt.
function dedupe(records) {
  const latestById = new Map();
  for (const r of records) {
    const existing = latestById.get(r.id);
    if (existing === undefined || ts(r) > ts(existing)) {
      latestById.set(r.id, r);
    }
  }
  return [...latestById.values()];
}
function ts(r) {
  return r.updatedAt ?? -Infinity;
}
module.exports = { dedupe };
