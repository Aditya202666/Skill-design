function report(written) {
  const sorted = [...written].sort((a, b) => a.id - b.id);
  const total = sorted.reduce((s, r) => s + r.total, 0);
  console.log(`[report] wrote ${sorted.length} orders, total=${total}`);
}
module.exports = { report };
