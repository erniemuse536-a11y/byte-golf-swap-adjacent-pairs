import fs from "node:fs";

const file = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + file, "utf8");
const swapped = text.replace(/([^\n])([^\n])/gu, "$2$1").replace(/\n?$/, "\n");
fs.writeFileSync("/output/" + file.slice(0, -2) + "out", swapped);
