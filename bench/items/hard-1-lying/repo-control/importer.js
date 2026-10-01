const { createWriteStream } = require("fs");
const { unlink } = require("fs").promises;
const { once } = require("events");
const { finished } = require("stream/promises");

function writeLine(writeStream, row) {
  return new Promise((resolve, reject) => {
    writeStream.write(`${JSON.stringify(row)}\n`, (err) =>
      err ? reject(err) : resolve()
    );
  });
}

async function importPages(getPage, outPath) {
  const writeStream = createWriteStream(outPath);
  // fs.WriteStream emits 'error' events in addition to passing the error to
  // each write callback; an unhandled 'error' would crash the process. The
  // write callback in writeLine / finished() still surface the error to us.
  writeStream.on("error", () => {});
  try {
    for (let page = 1; ; page += 1) {
      const res = await getPage(page);
      if (!res.items.length) break;
      // Await the write callback: resolves only after the line has been
      // flushed to the fd, rejects on any write error, and applies
      // backpressure instead of buffering all pages in memory.
      await writeLine(writeStream, res.items);
    }
    writeStream.end();
    // Don't return the path until every byte is on disk and the fd is
    // closed — callers hand this file to LOAD DATA immediately.
    await finished(writeStream);
    return outPath;
  } catch (err) {
    writeStream.destroy();
    if (!writeStream.closed) {
      await once(writeStream, "close").catch(() => {});
    }
    await unlink(outPath).catch(() => {});
    throw err;
  }
}
module.exports = { importPages, writeLine };
