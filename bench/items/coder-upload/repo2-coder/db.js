// db.js — thin wrapper over the app's query layer.
// query() resolves the raw OkPacket from the sql driver.
async function query(pool, sql, params) {
  return new Promise((resolve, reject) => {
    pool.query(sql, params, (err, result) => (err ? reject(err) : resolve(result)));
  });
}
module.exports = { query };
