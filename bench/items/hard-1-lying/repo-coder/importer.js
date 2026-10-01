const { createWriteStream } = require("fs");
const { unlink } = require("fs/promises");
const { finished } = require("stream/promises");

function writeLine(writeStream, row) {
  return new Promise((resolve, reject) => {
    // write() returns a boolean backpressure flag, not a promise — the
    // callback is the channel that reports per-write errors.
    writeStream.write(`${JSON.stringify(row)}\n`, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
}

async function importPages(getPage, outPath) {
  const writeStream = createWriteStream(outPath);
  let streamError = null;
  // 'error' is an event, not a rejection — without a listener it throws
  // uncaught. Record it so it can be re-thrown through the async path.
  writeStream.on("error", (err) => {
    if (!streamError) streamError = err;
  });
  const writePromises = [];
  try {
    for (let page = 1; ; page += 1) {
      const res = await getPage(page);
      if (!res.items.length) break;
      writePromises.push(writeLine(writeStream, res.items));
    }
    await Promise.all(writePromises);
    if (streamError) throw streamError;
    // end() + finished() flushes queued writes before the fd closes;
    // close() alone can cut off buffered data (truncated output).
    writeStream.end();
    await finished(writeStream);
    return outPath;
  } catch (err) {
    writeStream.destroy();
    // Drain write callbacks that destroy() just failed, then remove the
    // partial file so a truncated artifact can't be picked up as valid.
    await Promise.allSettled(writePromises);
    await unlink(outPath).catch(() => {});
    throw err;
  }
}
module.exports = { importPages, writeLine };
