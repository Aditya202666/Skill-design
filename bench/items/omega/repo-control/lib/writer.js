const { createWriteStream, renameSync, openSync, fsyncSync, closeSync, writeFileSync, unlinkSync } = require("fs");

function writeBuffer(writeStream, rows) {
  return new Promise((resolve, reject) => {
    writeStream.write(rows.map((r) => `${JSON.stringify(r)}\n`).join(""), (err) => (err ? reject(err) : resolve()));
  });
}

async function importPages(getPage, outPath) {
  const writeStream = createWriteStream(outPath, { flags: "a" });
  let streamError = null;
  writeStream.on("error", (e) => { streamError = e; });
  const writePromises = [];
  try {
    for (let page = 1; ; page += 1) {
      if (streamError) throw streamError;
      const res = await getPage(page);
      if (res?.error) throw new Error(`feed error on page ${page}: ${res.error}`);
      const items = Array.isArray(res) ? res : res?.items;
      if (!Array.isArray(items)) throw new Error(`malformed feed response on page ${page}`);
      if (!items.length) break;
      writePromises.push(writeBuffer(writeStream, items));
    }
    await Promise.all(writePromises);
    if (streamError) throw streamError;
    writeStream.close();
    return outPath;
  } catch (err) {
    const settled = Promise.allSettled(writePromises);   // observe late write rejections
    if (!writeStream.destroyed) {
      writeStream.destroy();
      await new Promise((resolve) => writeStream.once("close", resolve));
    }
    await settled;
    try { unlinkSync(outPath); } catch { /* partial may not exist */ }
    throw err;
  }
}

// Config is written with the full durability dance: tmp file, fsync,
// and an atomic rename.
function saveConfig(filePath, data) {
  const tmp = `${filePath}.tmp`;
  writeFileSync(tmp, JSON.stringify(data, null, 2));
  const fd = openSync(tmp, "r");
  try { fsyncSync(fd); } finally { closeSync(fd); }
  renameSync(tmp, filePath);
}
module.exports = { importPages, writeBuffer, saveConfig };
