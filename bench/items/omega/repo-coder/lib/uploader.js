const db = require("./db");

function parseLoadDataInfo(result) {
  const info = result?.info; // mysql2 ResultSetHeader — ticket's `result.message` is the mysqljs field, absent here
  if (typeof info !== "string") throw new Error("uploadBatch: cannot verify load — no info on result");
  const m = info.match(/Records:\s*(\d+)\s+Deleted:\s*(\d+)\s+Skipped:\s*(\d+)/);
  if (!m) throw new Error(`uploadBatch: cannot verify load — unparseable info: ${JSON.stringify(info)}`);
  return { records: +m[1], deleted: +m[2], skipped: +m[3] };
}

async function uploadBatch(pool, csvPath, tableName, rowCount) {
  const sql = `LOAD DATA LOCAL INFILE '${csvPath}' REPLACE INTO TABLE ${tableName}`;
  const result = await db.query(pool, sql);
  const { records, skipped } = parseLoadDataInfo(result); // throws — fail closed
  if (records !== rowCount || skipped !== 0) {
    throw new Error(`uploadBatch: incomplete load into ${tableName} — expected ${rowCount}, records=${records} skipped=${skipped}`);
  }
  console.log(`rows loaded, records=${records} expected=${rowCount}`);
  return result;
}
module.exports = { uploadBatch };
