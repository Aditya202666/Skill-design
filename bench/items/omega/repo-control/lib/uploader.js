const db = require("./db");
async function uploadBatch(pool, csvPath, tableName, rowCount) {
  const sql = `LOAD DATA LOCAL INFILE '${csvPath}' REPLACE INTO TABLE ${tableName}`;
  const result = await db.query(pool, sql);
  const m = /Records:\s*(\d+)/.exec(result.message || "");
  const records = m ? Number(m[1]) : null;
  console.log(`rows loaded, records=${records} affectedRows=${result.affectedRows} expected=${rowCount}`);
  if (records !== rowCount) {
    throw new Error(`load verification failed for ${tableName}: message=${JSON.stringify(result.message)} expected=${rowCount}`);
  }
  return result;
}
module.exports = { uploadBatch };
