const seen = new Set();
function alreadyProcessed(row) {
  const stamp = new Date(row.updatedAt).getTime(); // canonical key — Set stored ISO strings before, Date objects never matched
  if (Number.isNaN(stamp)) return false; // undated row: can't dedupe, don't skip
  if (seen.has(stamp)) return true;
  seen.add(stamp);
  return false;
}
function markProcessed(stamp) { seen.add(new Date(stamp).getTime()); }
module.exports = { alreadyProcessed, markProcessed };
