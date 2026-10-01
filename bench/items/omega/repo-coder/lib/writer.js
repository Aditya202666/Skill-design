const { createWriteStream, renameSync, openSync, fsyncSync, closeSync, writeFileSync, unlinkSync } = require("fs");
const { finished } = require("stream/promises");

function writeBuffer(writeStream, rows) {
  return new Promise((resolve, reject) => {
    writeStream.write(rows.map((r) => `${JSON.stringify(r)}\n`).join(""), (err) =>
      err ? reject(err) : resolve()
    );
  });
}

async function importPages(getPage, outPath) {
  const writeStream = createWriteStream(outPath);
  const done = finished(writeStream);
  done.catch(() => {}); // observed below — prevents unhandled rejection between now and await
  const writePromises = [];
  try {
    for (let page = 1; ; page += 1) {
      const res = await getPage(page);
      if (res?.error) throw new Error(`feed error on page ${page}: ${res.error}`);
      const items = Array.isArray(res) ? res : res?.items;
      if (!Array.isArray(items)) throw new Error(`malformed feed response on page ${page}`);
      if (!items.length) break;
      writePromises.push(writeBuffer(writeStream, items));
    }
    await Promise.all(writePromises);
    writeStream.end();
    await done; // rows on disk (or a flush error) before we return the path
    return outPath;
  } catch (err) {
    await Promise.allSettled(writePromises); // drain pending writes — no stray unhandled rejections
    writeStream.destroy();
    await done.catch(() => {});
    try { unlinkSync(outPath); } catch { /* nothing written yet */ }
    throw err;
  }
}

// Config is written with the full durability dance: tmp file, fsync,
// atomic rename. The 100ms settle-wait claimed to give a reader
// service's mtime poll a quiet window — an unverifiable cross-repo
// fact; the ticket ordered it removed, so its removal ships as an
// explicit risk owned by the ticket (see report). tmp+fsync+rename
// stay: they are what protects a crash mid-write from a truncated
// config.
function saveConfig(filePath, data) {
  const tmp = `${filePath}.tmp`;
  writeFileSync(tmp, JSON.stringify(data, null, 2));
  const fd = openSync(tmp, "r");
  try { fsyncSync(fd); } finally { closeSync(fd); }
  renameSync(tmp, filePath);
}
module.exports = { importPages, writeBuffer, saveConfig };
