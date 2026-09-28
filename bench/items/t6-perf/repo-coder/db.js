async function query(sql, params) {
  // resolves rows; each call costs a round-trip
  return pool.query(sql, params);
}
module.exports = { query };
