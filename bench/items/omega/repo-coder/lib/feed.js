// Upstream returns paged arrays. On quiet days the API returns
// {"error":"No data for the requested date range"} with HTTP 200.
async function getPage(page) { /* network call */ }
module.exports = { getPage };
