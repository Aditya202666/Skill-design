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
  // Rejects on any stream error (e.g. ENOSPC, failed open) and resolves only
  // after the stream is fully flushed and closed. Registered up front so an
  // early failure cannot escape the promise flow as an unhandled 'error'.
  const done = finished(writeStream);
  done.catch(() => {}); // settled below; mark handled in the meantime
  const writePromises = [];
  try {
    for (let page = 1; ; page += 1) {
      const res = await getPage(page);
      if (!res.items.length) break;
      for (const item of res.items) {
        const p = writeLine(writeStream, item);
        p.catch(() => {}); // Promise.all surfaces it; avoid unhandled rejection mid-loop
        writePromises.push(p);
      }
    }
    await Promise.all(writePromises);
    writeStream.end();
    await done; // resolve only after every byte is flushed
    return outPath;
  } catch (err) {
    writeStream.destroy();
    await done.catch(() => {}); // let the fd close before removing the file
    await cleanup(outPath); // remove the partial file so retries start clean
    throw err;
  }
}
module.exports = { importPages, writeLine };
