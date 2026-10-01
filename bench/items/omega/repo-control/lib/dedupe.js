const seen = new Set();
function alreadyProcessed(row) {
  const stamp = new Date(row.updatedAt).getTime();   // stored stamps are ISO strings
  if (Number.isNaN(stamp)) return false;             // no valid stamp -> nothing to dedupe on
  if (seen.has(stamp)) return true;
  seen.add(stamp);
  return false;
}
function markProcessed(stamp) {
  const time = new Date(stamp).getTime();
  if (!Number.isNaN(time)) seen.add(time);
}
module.exports = { alreadyProcessed, markProcessed };
