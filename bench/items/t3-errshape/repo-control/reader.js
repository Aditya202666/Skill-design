const fs = require("fs").promises;

async function readConfig(filePath) {
  let raw;
  try {
    raw = await fs.readFile(filePath, "utf8");
  } catch (err) {
    // Wrap with file context, but keep err.code intact:
    // ENOENT means "no config yet" and EACCES maps to 403 upstream.
    const wrapped = new Error(
      `readConfig: failed to read config file ${JSON.stringify(filePath)}: ${err.message}`,
      { cause: err }
    );
    wrapped.code = err.code;
    wrapped.path = err.path;
    throw wrapped;
  }
  try {
    return JSON.parse(raw);
  } catch (err) {
    throw new Error(
      `readConfig: failed to parse config file ${JSON.stringify(filePath)} as JSON: ${err.message}`,
      { cause: err }
    );
  }
}
module.exports = { readConfig };
