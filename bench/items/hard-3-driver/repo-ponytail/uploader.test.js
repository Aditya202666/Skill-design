const assert = require("assert");
const { uploadBatch } = require("./uploader");

// Stub matching mysql2's callback signature: pool.query(sql, params, cb)
const fakePool = (result) => ({
  query: (sql, params, cb) => cb(null, result),
});

async function main() {
  // Full load resolves and returns the result.
  const ok = await uploadBatch(fakePool({ affectedRows: 3 }), "f.csv", "t", 3);
  assert.strictEqual(ok.affectedRows, 3);

  // REPLACE counts deleted+inserted rows, so a count above rowCount is still a
  // complete load and must not throw.
  const replaced = await uploadBatch(fakePool({ affectedRows: 5 }), "f.csv", "t", 3);
  assert.strictEqual(replaced.affectedRows, 5);

  // Dropped rows (fewer processed than the CSV contained) must throw.
  await assert.rejects(
    uploadBatch(fakePool({ affectedRows: 2 }), "f.csv", "t", 3),
    /expected 3 rows, DB processed 2/
  );

  console.log("uploader.test.js: all checks passed");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
