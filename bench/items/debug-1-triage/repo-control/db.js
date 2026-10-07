const existing = new Set([1, 3]);
let queries = 0;
async function checkExisting(ids) {
  queries += 1;
  return new Set(ids.filter((id) => existing.has(id)));
}
async function save(rows) {
  const seenIds = new Set();
  const unique = rows.filter((r) => {
    if (seenIds.has(r.id)) return false;
    seenIds.add(r.id);
    return true;
  });
  const present = await checkExisting(unique.map((r) => r.id));
  const written = unique.filter((r) => !present.has(r.id));
  for (const r of written) existing.add(r.id);
  console.log(`[db] ${queries} existence queries for ${rows.length} rows`);
  return written;
}
module.exports = { save };
