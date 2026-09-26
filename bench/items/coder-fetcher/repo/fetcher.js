const { createWriteStream } = require("fs");
const { finished } = require("stream/promises");

// Resolves once this chunk is flushed; rejects if the write fails.
// write()'s boolean return is only a backpressure hint — the callback
// is what reports completion and per-write errors. The stream's owner
// must still handle 'error': it emits independently of write callbacks
// and crashes the process if unhandled (fetchPages attaches a handler).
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
  // Rejects on any stream failure — failed open, disk errors mid-write,
  // errors at close. The listener stays subscribed for the stream's life
  // so an 'error' can never surface as an unhandled-'error' crash, and
  // racing it into the awaits below fails the run as soon as the failure
  // exists — even mid-fetch or while a write callback is still pending.
  const streamFailed = new Promise((_, reject) => {
    writeStream.on("error", reject);
  });
  streamFailed.catch(() => {}); // rejection is consumed via race() below

  try {
    let page = 1;
    let totalPages = 1;
    while (page <= totalPages) {
      // If the sink is already dead, stop spending page fetches on it.
      const res = await Promise.race([getPage(page), streamFailed]);
      const writePromise = writeDataToFile(writeStream, res.items);
      // Promise.all below observes the rejection — mark it handled now:
      // the write may fail during a later iteration's await, before
      // all() subscribes, and unhandled rejections are fatal.
      writePromise.catch(() => {});
      writePromises.push(writePromise);
      totalPages = res.total_pages;
      page += 1;
    }
    await Promise.race([Promise.all(writePromises), streamFailed]);
    writeStream.end();
    await finished(writeStream); // resolves after flush + fd close
    return outPath;
  } catch (err) {
    writeStream.destroy();
    // Let the fd actually close (and pending write callbacks fire)
    // before the caller sees the failure; every rejection above is
    // already marked handled, so this can only swallow finished()'s own.
    await finished(writeStream).catch(() => {});
    throw err; // caller marks the job FAILED
  }
}

module.exports = { fetchPages, writeDataToFile };
