const { createWriteStream } = require("fs");

// stream.write()'s boolean return is backpressure, not completion. The
// write callback fires when the chunk is flushed and receives the error
// if the write failed, so a real disk failure now rejects here.
function writeDataToFile(writeStream, data) {
  return new Promise((resolve, reject) => {
    writeStream.write(`${JSON.stringify(data)}\n`, (err) =>
      err ? reject(err) : resolve()
    );
  });
}

async function fetchPages(getPage, outPath) {
  const writeStream = createWriteStream(outPath);
  // Stream errors also fire as an 'error' event — including ones with no
  // write callback in flight (e.g. open failure). Record it so it fails
  // the run instead of crashing the process as an unhandled 'error'.
  let streamError = null;
  writeStream.on("error", (err) => {
    streamError = err;
  });
  let page = 1;
  let totalPages = 1;
  try {
    while (page <= totalPages) {
      const res = await getPage(page);      // may take a while
      if (streamError) throw streamError;   // don't write to a dead stream
      await writeDataToFile(writeStream, res.items);
      totalPages = res.total_pages;
      page += 1;
    }
    if (streamError) throw streamError;
    writeStream.close();
    return outPath;
  } catch (err) {
    writeStream.close();
    throw err; // caller marks the job FAILED
  }
}

module.exports = { fetchPages, writeDataToFile };
