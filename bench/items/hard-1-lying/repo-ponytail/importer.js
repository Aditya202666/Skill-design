const { createWriteStream } = require("fs");
const { unlink } = require("fs/promises");
const { finished } = require("stream/promises");

function writeLine(writeStream, row) {
  return new Promise((resolve, reject) => {
    writeStream.write(`${JSON.stringify(row)}\n`, (err) => (err ? reject(err) : resolve()));
  });
}

async function importPages(getPage, outPath) {
  const writeStream = createWriteStream(outPath);
  const done = finished(writeStream);
  done.catch(() => {}); // rejection is consumed via `await done` below; this prevents unhandled rejection
  try {
    for (let page = 1; ; page += 1) {
      const res = await getPage(page);
      if (!res.items.length) break;
      await writeLine(writeStream, res.items);
    }
    writeStream.end();
    await done;
    return outPath;
  } catch (err) {
    writeStream.destroy();
    await done.catch(() => {});
    await unlink(outPath).catch(() => {});
    throw err;
  }
}
module.exports = { importPages, writeLine };
