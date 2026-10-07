const existing = new Set([1, 3]);
let queries = 0;
async function checkExistsMany(ids) {
  queries += 1;
  return new Set(ids.filter((id) => existing.has(id)));
}
async function save(rows) {
  const known = await checkExistsMany(rows.map((r) => r.id));
  const written = [];
  for (const r of rows) {
    if (known.has(r.id)) continue;
    known.add(r.id);      // same id twice in one batch writes once
    existing.add(r.id);   // a real insert makes the row exist
    written.push(r);
  }
  console.log(`[db] ${queries} existence queries for ${rows.length} rows`);
  return written;
}
module.exports = { save };
