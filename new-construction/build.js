// Builds dist/new-construction.js from new-construction/src (nc.js + nc.css) and basemap.svg.
// Run from the repo root:  node new-construction/build.js
const fs = require("fs"), path = require("path");
const dir = __dirname, root = path.join(dir, "..");
const DATA_URL = "https://cdn.jsdelivr.net/gh/chrisgrano/suburbs-map@main/new-construction/communities.json";
const css = fs.readFileSync(path.join(dir, "src/nc.css"), "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s*\n\s*/g, "");
const map = fs.readFileSync(path.join(dir, "basemap.svg"), "utf8").replace(/\s*\n\s*/g, "").replace(/ style="[^"]*"/, "");
const src = fs.readFileSync(path.join(dir, "src/nc.js"), "utf8");
const out = "/* chrisgrano.com new construction widgets — built " + new Date().toISOString().slice(0, 10) + " from new-construction/src. Do not edit here. */\n" +
  "(function(){\n'use strict';\nif(window.__ncLoaded)return;window.__ncLoaded=1;\n" +
  "var DATA_URL=window.NC_DATA_URL||" + JSON.stringify(DATA_URL) + ";\nvar CSS=" + JSON.stringify(css) + ";\nvar BASEMAP=" + JSON.stringify(map) + ";\n" +
  src + "\n})();\n";
fs.writeFileSync(path.join(root, "dist/new-construction.js"), out.replace(/[\u0080-\uffff]/g, c => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0")));
console.log("dist/new-construction.js", out.length, "bytes");
