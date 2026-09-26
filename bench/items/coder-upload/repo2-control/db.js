// db.js — thin wrapper over the app's query layer.
// query() resolves the raw OkPacket from the sql driver:
//   { fieldCount, affectedRows, insertId, serverStatus,
//     warningCount, message, changedRows }
// For LOAD DATA, `message` carries the row accounting:
//   "Records: N  Deleted: N  Skipped: N  Warnings: N"
async function query(pool, sql, params) {
  return new Promise((resolve, reject) => {
    pool.query(sql, params, (err, result) => (err ? reject(err) : resolve(result)));
  });
}
module.exports = { query };
