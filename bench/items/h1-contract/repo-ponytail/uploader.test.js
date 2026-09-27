// uploader.test.js — assert-based self-check, run with: node uploader.test.js
const assert = require("assert");
const { uploadBatch } = require("./uploader");

const poolWith = (result) => ({
  query: (sql, params, cb) => cb(null, result),
});

(async () => {
  // exact match: succeeds
  const ok = await uploadBatch(poolWith({ affectedRows: 100 }), "a.csv", "t", 100);
  assert.strictEqual(ok.affectedRows, 100);

  // affectedRows > rowCount is fine: REPLACE counts each replaced row as 2
  await uploadBatch(poolWith({ affectedRows: 130 }), "a.csv", "t", 100);

  // shortfall: throws with the counts in the message
  await assert.rejects(
    uploadBatch(poolWith({ affectedRows: 97 }), "a.csv", "t", 100),
    /97\/100/
  );

  console.log("ok");
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
