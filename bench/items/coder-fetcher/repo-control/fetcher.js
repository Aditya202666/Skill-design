const { createWriteStream } = require("fs");
const { finished } = require("stream/promises");

// stream.write()'s boolean return value is a backpressure hint, NOT
// completion — resolving with it let disk errors pass silently and
// reported success before data reached the file. Resolve only when the
// write callback fires without an error (chunk flushed); reject with the
// error when the write fails.
function writeDataToFile(writeStream, data) {
  return new Promise((resolve, reject) => {
    writeStream.write(`${JSON.stringify(data)}\n`, (err) => {
      if (err) reject(err);
      else resolve();
    });
  });
}

async function fetchPages(getPage, outPath) {
  const writeStream = createWriteStream(outPath);
  const writePromises = [];
  let page = 1;
  let totalPages = 1;

  // Rejects the instant the stream errors — aborts the run mid-fetch via
  // Promise.race below, and keeps the 'error' event from surfacing as an
  // uncaught exception instead of a rejection the caller can catch.
  const streamError = new Promise((_, reject) => {
    writeStream.once("error", reject);
  });
  // Mark the rejection as handled for the moments when nothing is racing
  // it yet; Promise.race still observes the rejection when awaited.
  streamError.catch(() => {});

  try {
    while (page <= totalPages) {
      const res = await Promise.race([getPage(page), streamError]);
      const write = writeDataToFile(writeStream, res.items);
      // The run may abort (stream error or getPage throw) before
      // Promise.all below observes this promise; pre-mark its rejection
      // as handled so it can never surface as unhandled.
      write.catch(() => {});
      writePromises.push(write);
      totalPages = res.total_pages;
      page += 1;
    }
    await Promise.race([Promise.all(writePromises), streamError]);
    writeStream.end();
    // Wait for the fd to flush and close before reporting the path —
    // returning early let the caller read a still-buffered, truncated file.
    await Promise.race([finished(writeStream), streamError]);
    return outPath;
  } catch (err) {
    writeStream.destroy();
    throw err; // caller marks the job FAILED
  }
}

module.exports = { fetchPages, writeDataToFile };
