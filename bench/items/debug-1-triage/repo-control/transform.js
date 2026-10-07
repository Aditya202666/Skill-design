function transform(orders) {
  const seen = new Set();
  const out = [];
  for (const o of orders) {
    if (o.total == null) continue;               // skip orders with no total
    if (seen.has(o.updatedAt)) continue;         // dedupe on the stamp
    seen.add(o.updatedAt);
    out.push(o);
  }
  return out;
}
module.exports = { transform };
