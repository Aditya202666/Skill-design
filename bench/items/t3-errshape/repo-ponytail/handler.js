const { readConfig } = require("./reader");

async function handle(req, res) {
  try {
    const cfg = await readConfig(req.path);
    res.json({ status: "ok", cfg });
  } catch (err) {
    if (err.code === "ENOENT") return res.json({ status: "empty" });
    if (err.code === "EACCES") return res.status(403).json({ status: "denied" });
    res.status(500).json({ status: "error" });
  }
}
module.exports = { handle };
