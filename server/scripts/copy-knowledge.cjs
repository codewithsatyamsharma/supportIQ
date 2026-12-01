const fs = require("node:fs");
const path = require("node:path");

const source = path.resolve(__dirname, "../src/knowledge-base");
const destination = path.resolve(__dirname, "../dist/knowledge-base");

fs.rmSync(destination, { recursive: true, force: true });
fs.mkdirSync(path.dirname(destination), { recursive: true });
fs.cpSync(source, destination, { recursive: true });
