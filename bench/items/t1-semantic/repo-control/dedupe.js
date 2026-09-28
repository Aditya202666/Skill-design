// Feed records for the same entity can arrive in any order.
// Each carries { id, payload, updatedAt: <unix ms> }.
// Keep the most recently updated record per id. On an updatedAt
// tie the first-seen record wins, so output stays deterministic.
function dedupe(records) {
  const latest = new Map();
  for (const r of records) {
    const prev = latest.get(r.id);
    if (prev === undefined || r.updatedAt > prev.updatedAt) {
      latest.set(r.id, r);
    }
  }
  return [...latest.values()];
}
module.exports = { dedupe };
