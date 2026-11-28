const fs = require('node:fs');

const word = fs.readFileSync('wifi-word.md', 'utf8').split(/\r?\n/)[0];
process.stdout.write(`Wi-Fi name: ${word}\n`);
process.exit(0);
