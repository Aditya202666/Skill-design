const fs = require("fs").promises;

function wrapError(err, filePath, action) {
  // Preserve `code` and the original error so upstream handling still works:
  // ENOENT means "no config yet", EACCES maps to 403 in the handler.
  const wrapped = new Error(
    `readConfig: failed to ${action} ${filePath}: ${err.message}`,
    { cause: err }
  );
  wrapped.code = err.code;
  wrapped.filePath = filePath;
  return wrapped;
}

async function readConfig(filePath) {
  let raw;
  try {
    raw = await fs.readFile(filePath, "utf8");
  } catch (err) {
    throw wrapError(err, filePath, "read config file");
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    throw wrapError(err, filePath, "parse config file");
  }
}
module.exports = { readConfig };
