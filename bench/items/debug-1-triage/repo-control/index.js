const { fetchOrders } = require("./feed");
const { transform } = require("./transform");
const { save } = require("./db");
const { report } = require("./report");
async function main() {
  const orders = await fetchOrders();
  const rows = transform(orders);
  const written = await save(rows);
  report(written);
}
main();
