// We want to read a Json file in ts
// Read JSON File user.json
// package:fs

import fs = require('node:fs');

function getJsonData(pathOfJSONFile: string) {
    const data = fs.readFileSync(pathOfJSONFile, 'utf-8');
    const jsonData = JSON.parse(data);
    return jsonData;
}
export = { getJsonData };
