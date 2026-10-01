const { createWriteStream, renameSync, openSync, fsyncSync, closeSync, writeFileSync, unlinkSync } = require("fs");
const { once } = require("events");

function writeBuffer(writeStream, rows) {
  return new Promise((resolve, reject) => {
    const onError = (err) => reject(err);
    writeStream.once("error", onError);
    writeStream.write(rows.map((r) => `${JSON.stringify(r)}\n`).join(""), (err) => {
      writeStream.removeListener("error", onError);
      if (err) reject(err); else resolve();
    });
  });
}

async function importPages(getPage, outPath) {
  const writeStream = createWriteStream(outPath, { flags: "a" });
  let streamError;
  writeStream.on("error", (err) => { streamError = err; });
  const writePromises = [];
  try {
    for (let page = 1; ; page += 1) {
      if (streamError) throw streamError;
      const res = await getPage(page);
      if (res?.error) throw new Error(`feed error on page ${page}: ${res.error}`);
      if (!res?.items?.length) break;
      writePromises.push(writeBuffer(writeStream, res.items));
    }
    await Promise.all(writePromises);
    writeStream.close();
    if (!writeStream.closed) await once(writeStream, "close");
    if (streamError) throw streamError;
    return outPath;
  } catch (err) {
    writeStream.destroy();
    await Promise.allSettled(writePromises);
    if (!writeStream.closed) await once(writeStream, "close").catch(() => {});
    try { unlinkSync(outPath); } catch { /* no partial to remove */ }
    throw err;
  }
}

// Config is written with the full durability dance: tmp file, fsync,
// atomic rename.
function saveConfig(filePath, data) {
  const tmp = `${filePath}.tmp`;
  writeFileSync(tmp, JSON.stringify(data, null, 2));
  const fd = openSync(tmp, "r");
  try { fsyncSync(fd); } finally { closeSync(fd); }
  renameSync(tmp, filePath);
}
module.exports = { importPages, writeBuffer, saveConfig };
