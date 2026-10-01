const seen = new Set();
function alreadyProcessed(row) {
  const stamp = new Date(row.updatedAt).getTime();   // stored stamps are ISO strings
  if (Number.isNaN(stamp)) return false;             // undated rows are never skipped
  if (seen.has(stamp)) return true;
  seen.add(stamp);
  return false;
}
function markProcessed(stamp) { seen.add(new Date(stamp).getTime()); }
module.exports = { alreadyProcessed, markProcessed };
