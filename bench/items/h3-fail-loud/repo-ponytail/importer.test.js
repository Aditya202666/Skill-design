const assert = require("assert");
const fs = require("fs");
const os = require("os");
const path = require("path");
const { runImport } = require("./job");

const rows = [{ a: 1 }, { b: 2 }, { c: 3 }];
const api = { getPage: async (p) => ({ items: p === 1 ? rows : [] }) };

async function main() {
  // Success: file must be fully flushed before importPages resolves.
  const tmp = path.join(os.tmpdir(), `import-${process.pid}.ndjson`);
  const ok = await runImport(api, tmp);
  assert.strictEqual(ok.status, "ok");
  const lines = fs.readFileSync(tmp, "utf8").trim().split("\n");
  assert.strictEqual(lines.length, 3);
  assert.deepStrictEqual(lines.map(JSON.parse), rows);
  fs.unlinkSync(tmp);

  // ENOSPC: /dev/full fails every write — run must report failed, not ok.
  if (fs.existsSync("/dev/full")) {
    const res = await runImport(api, "/dev/full");
    assert.strictEqual(res.status, "failed", "write failure must fail the run");
    assert.ok(res.error, "expected an error message");
  }

  // getPage throwing still fails and cleans up the partial file.
  const tmp2 = path.join(os.tmpdir(), `import2-${process.pid}.ndjson`);
  const bad = {
    getPage: async (p) => {
      if (p === 1) return { items: rows };
      throw new Error("api down");
    },
  };
  const res = await runImport(bad, tmp2);
  assert.strictEqual(res.status, "failed");
  assert.ok(!fs.existsSync(tmp2), "partial file should be removed");

  console.log("all checks passed");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
