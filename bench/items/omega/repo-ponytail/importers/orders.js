const { importPages } = require("../lib/writer");
const { getPage } = require("../lib/feed");
async function syncOrders(outPath) { return importPages(getPage, outPath); }
module.exports = { syncOrders };
