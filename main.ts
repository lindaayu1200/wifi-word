import { readFileSync } from "node:fs";

const firstLine = readFileSync("wifi-word.md", "utf8").split(/\r?\n/)[0];

console.log(`Wi-Fi name: ${firstLine}`);
console.log(firstLine.toUpperCase());
