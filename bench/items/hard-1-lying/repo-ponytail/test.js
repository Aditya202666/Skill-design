const assert = require("assert");
const { existsSync, readFileSync } = require("fs");
const { Writable } = require("stream");
const { tmpdir } = require("os");
const { join } = require("path");
const { importPages, writeLine } = require("./importer");
const { uploadBatch } = require("./uploader");

async function main() {
  // importPages resolves only after all pages are flushed to disk
  const out = join(tmpdir(), `imp-ok-${Date.now()}.jsonl`);
  const pages = { 1: ["a", "b"], 2: ["c"], 3: [] };
  assert.strictEqual(await importPages(async (p) => ({ items: pages[p] || [] }), out), out);
  const lines = readFileSync(out, "utf8").trim().split("\n");
  assert.deepStrictEqual(lines.map(JSON.parse), [["a", "b"], ["c"]]);

  // a fetch failure mid-run rejects and deletes the partial file
  const partial = join(tmpdir(), `imp-fail-${Date.now()}.jsonl`);
  await assert.rejects(
    importPages(async (p) => {
      if (p === 2) throw new Error("fetch failed");
      return { items: ["x"] };
    }, partial)
  );
  assert.strictEqual(existsSync(partial), false);

  // a stream/write failure rejects (was: resolved the write() boolean)
  await assert.rejects(importPages(async () => ({ items: ["x"] }), "/no/such/dir/f.jsonl"));
  const broken = new Writable({ write(c, e, cb) { cb(new Error("boom")); } });
  broken.on("error", () => {}); // importPages handles this via finished(); bare streams need it too
  await assert.rejects(writeLine(broken, "row"), /boom/);

  // uploadBatch throws on row-count mismatch, returns on match
  const shortPool = { query: (sql, params, cb) => cb(null, { affectedRows: 2 }) };
  await assert.rejects(uploadBatch(shortPool, "f.csv", "t", 3), /row count mismatch/);
  const okPool = { query: (sql, params, cb) => cb(null, { affectedRows: 3 }) };
  assert.strictEqual((await uploadBatch(okPool, "f.csv", "t", 3)).affectedRows, 3);

  console.log("all checks passed");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
