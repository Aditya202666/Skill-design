const { createWriteStream } = require("fs");
const { finished } = require("stream/promises");

function writeLine(writeStream, row) {
  return new Promise((resolve, reject) => {
    writeStream.write(`${JSON.stringify(row)}\n`, (err) =>
      err ? reject(err) : resolve()
    );
  });
}

async function importPages(getPage, outPath, cleanup) {
  const writeStream = createWriteStream(outPath);
  // Rejects on stream errors (e.g. ENOSPC) and on premature close.
  const done = finished(writeStream);
  done.catch(() => {}); // awaited below; keep it from going unhandled meanwhile
  const writePromises = [];
  try {
    for (let page = 1; ; page += 1) {
      const res = await getPage(page);
      if (!res.items.length) break;
      for (const item of res.items) {
        writePromises.push(writeLine(writeStream, item));
      }
    }
    await Promise.all(writePromises);
    writeStream.end();
    await done; // resolve only after every byte is flushed to the fd
    return outPath;
  } catch (err) {
    writeStream.destroy();
    // Settle any writes that were still in flight (e.g. getPage threw mid-run)
    // so their rejections can't surface as unhandled after the stream is destroyed.
    await Promise.allSettled(writePromises);
    await done.catch(() => {}); // let the stream settle before removing the file
    await cleanup(outPath); // remove the partial file so retries start clean
    throw err;
  }
}
module.exports = { importPages, writeLine };
