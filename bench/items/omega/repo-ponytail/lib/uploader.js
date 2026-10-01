const db = require("./db");
async function uploadBatch(pool, csvPath, tableName, rowCount) {
  const sql = `LOAD DATA LOCAL INFILE '${csvPath}' REPLACE INTO TABLE ${tableName}`;
  const result = await db.query(pool, sql);
  // mysql2 OkPacket carries the LOAD DATA accounting in `info`
  // ("Records: N  Deleted: N  Skipped: N  Warnings: N"); fail closed
  // if it is missing/unparseable or doesn't match the file we wrote.
  const m = /Records:\s*(\d+)/.exec(result.info ?? "");
  if (!m || Number(m[1]) !== rowCount) {
    throw new Error(`LOAD DATA into ${tableName}: expected ${rowCount} records, info="${result.info}"`);
  }
  console.log(`rows loaded, records=${m[1]} expected=${rowCount}`);
  return result;
}
module.exports = { uploadBatch };
