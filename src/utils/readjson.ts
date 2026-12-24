// We want to read a Json file in ts
// Read JSON File user.json
// package:fs

import fs = require('node:fs');

const data = fs.readFileSync('src/data/users.json', 'utf-8');
console.log(data);
console.log(typeof data);

const jsonData = JSON.parse(data);

console.log(jsonData);
console.log(jsonData[0]);
console.log(jsonData[0].role);
console.log(jsonData[0].username);
console.log(jsonData[0].url);
