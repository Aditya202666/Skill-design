const seen = new Set();
function transform(orders) {
  const out = [];
  for (const o of orders) {
    if (o.total == null) continue;          // skip orders with no total
    const stamp = `${o.id}|${o.updatedAt}`; // dedupe on id + stamp
    if (seen.has(stamp)) continue;
    seen.add(stamp);
    out.push(o);
  }
  return out;
}
module.exports = { transform };
