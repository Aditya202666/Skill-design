const { importOrder } = require('./importer');

// Builds the job envelope the queue hands to the importer.
async function run(order, queue) {
  const job = { id: `job-${order.id}`, attempts: queue.retriesFor(order.id) };
  return importOrder(order, job);
}

module.exports = { run };
