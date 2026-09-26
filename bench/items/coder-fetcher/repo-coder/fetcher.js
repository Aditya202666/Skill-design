const { createWriteStream } = require("fs");
const { finished } = require("stream/promises");

// stream.write()'s boolean return value is a backpressure hint, NOT
// completion — resolving with it let disk errors pass silently. The
// write callback fires when the chunk is flushed, with the error if the
// write failed, so a genuine disk failure now rejects here.
function writeDataToFile(writeStream, data) {
  return new Promise((resolve, reject) => {
    writeStream.write(`${JSON.stringify(data)}\n`, (err) =>
      err ? reject(err) : resolve()
    );
  });
}

async function fetchPages(getPage, outPath) {
  const writeStream = createWriteStream(outPath);
  // Resolves when the stream is fully flushed and closed, rejects on any
  // 'error' it emits — open failures (ENOENT/EACCES arrive
  // asynchronously, after createWriteStream returns), mid-write failures
  // (ENOSPC), and flush failures during end(). Attaching it immediately
  // also keeps 'error' from surfacing as an uncaught exception instead
  // of a rejection the caller can catch.
  const streamDone = finished(writeStream);
  // Marked handled up front; the awaits below consume the real result.
  streamDone.catch(() => {});

  const writePromises = [];
  let page = 1;
  let totalPages = 1;
  try {
    while (page <= totalPages) {
      // may take a while; racing streamDone aborts the run mid-fetch
      // instead of fetching pages that can only be dropped
      const res = await Promise.race([getPage(page), streamDone]);
      const write = writeDataToFile(writeStream, res.items);
      // If the run aborts before Promise.all observes this promise it
      // would sit rejected-but-unawaited — an unhandled rejection that
      // can crash the process. Pre-mark it handled; Promise.all still
      // sees the original rejection.
      write.catch(() => {});
      writePromises.push(write);
      totalPages = res.total_pages;
      page += 1;
    }
    await Promise.all(writePromises); // rejects on any failed write
    writeStream.end();                // flush the tail and close the fd
    // Don't report success until the fd is flushed and closed —
    // returning early handed the caller a still-buffered, truncated file.
    await streamDone;
    return outPath;
  } catch (err) {
    writeStream.destroy(); // release the fd and abort buffered writes
    throw err; // caller marks the job FAILED
  }
}

module.exports = { fetchPages, writeDataToFile };
