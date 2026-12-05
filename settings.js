const fs = require("fs");
const path = require("path");
const { resolveConfigPath, writeConfigFile } = require("./config-paths");

const SETTINGS_NAME = "bengalcalc-settings.json";

const DEFAULTS = {
  mode: "algebraic",
  layout: "scientific",
};

function load() {
  try {
    const saved = JSON.parse(fs.readFileSync(resolveConfigPath(SETTINGS_NAME), "utf8"));
    return { ...DEFAULTS, ...saved };
  } catch {
    return { ...DEFAULTS };
  }
}

function save(settings) {
  writeConfigFile(resolveConfigPath(SETTINGS_NAME), JSON.stringify(settings, null, 2));
}

module.exports = { load, save };
