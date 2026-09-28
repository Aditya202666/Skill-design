const fs = require("fs");

function writeConfig(filePath, data) {
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

module.exports = { writeConfig };
