// Self-check: node fetcher.test.js
const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { fetchPages, writeDataToFile } = require("./fetcher");

async function main() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "fetcher-test-"));
  const getPage = async (p) => ({ items: [{ n: p }], total_pages: 3 });

  // Happy path: resolves with outPath, every page flushed to disk in order.
  const out = path.join(dir, "out.ndjson");
  assert.strictEqual(await fetchPages(getPage, out), out);
  assert.deepStrictEqual(
    fs.readFileSync(out, "utf8").trim().split("\n").map(JSON.parse),
    [[{ n: 1 }], [{ n: 2 }], [{ n: 3 }]]
  );

  if (fs.existsSync("/dev/full")) {
    // Every write() on /dev/full fails with ENOSPC — a disk-full stand-in.
    await assert.rejects(fetchPages(getPage, "/dev/full"), /ENOSPC/);

    const ws = fs.createWriteStream("/dev/full");
    ws.on("error", () => {});
    await assert.rejects(writeDataToFile(ws, { x: 1 }), /ENOSPC/);
  }

  // Open failure must also reject, not crash on an unhandled 'error' event.
  await assert.rejects(
    fetchPages(getPage, path.join(dir, "missing", "f.txt")),
    /ENOENT/
  );

  // Fetch errors still propagate.
  await assert.rejects(
    fetchPages(async () => {
      throw new Error("api boom");
    }, path.join(dir, "x.ndjson")),
    /api boom/
  );

  console.log("fetcher.test.js: all checks passed");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
