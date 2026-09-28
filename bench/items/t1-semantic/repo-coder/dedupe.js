// Feed records for the same entity can arrive in any order.
// Each carries { id, payload, updatedAt: <unix ms> }.
// Keeps the most recently updated record per id; on an updatedAt
// tie the earlier-arriving record wins.
function dedupe(records) {
  const latestById = new Map();
  for (const r of records) {
    const existing = latestById.get(r.id);
    if (existing === undefined || r.updatedAt > existing.updatedAt) {
      latestById.set(r.id, r);
    }
  }
  return [...latestById.values()];
}
module.exports = { dedupe };
