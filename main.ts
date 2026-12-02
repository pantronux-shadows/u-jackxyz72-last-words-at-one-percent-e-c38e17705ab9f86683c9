const { mkdirSync, writeFileSync } = require('node:fs');

mkdirSync('/output', { recursive: true });
writeFileSync('/output/entry.txt', 'One percent. Quick, prop up my cable with that book on phone addiction.', 'utf8');
