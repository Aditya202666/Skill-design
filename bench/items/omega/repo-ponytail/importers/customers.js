const { importPages } = require("../lib/writer");
const { getPage } = require("../lib/feed");
async function syncCustomers(outPath) { return importPages(getPage, outPath); }
module.exports = { syncCustomers };
