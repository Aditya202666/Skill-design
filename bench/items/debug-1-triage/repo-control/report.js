function report(written) {
  written.sort((a, b) => a.id - b.id);
  const total = written.reduce((s, r) => s + r.total, 0);
  console.log(`[report] wrote ${written.length} orders, total=${total}`);
}
module.exports = { report };
