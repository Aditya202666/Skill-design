const { importPages } = require("./importer");
const { unlink } = require("fs").promises;

async function runImport(api, outPath) {
  // Removes the partial file so retries start clean.
  const cleanup = (p) => unlink(p).catch(() => {});
  try {
    await importPages(api.getPage, outPath, cleanup);
    return { status: "ok", outPath };
  } catch (err) {
    return { status: "failed", error: err.message };
  }
}
module.exports = { runImport };
