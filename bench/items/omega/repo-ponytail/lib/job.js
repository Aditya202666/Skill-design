const { importPages } = require("./writer");
const STATUS = { RUNNING: "RUNNING", COMPLETED: "COMPLETED", FAILED_IN_PIPELINE: "FAILED_IN_PIPELINE" };
async function runJob(getPage, outPath, attempts = 3) {
  for (let tryN = 0; tryN < attempts; tryN += 1) {
    try { await importPages(getPage, outPath); return { status: STATUS.COMPLETED }; }
    catch (err) { if (tryN === attempts - 1) throw err; }
  }
}
module.exports = { runJob, STATUS };
