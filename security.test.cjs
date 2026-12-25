const test = require('node:test');
const assert = require('node:assert/strict');
const { convertCsv } = require('./src/app');
test('synthetic CSV is parsed without reading a real file', async()=> {
    const data = await convertCsv('name,value\nfixture,12\n');
    assert.deepEqual(data,[{name:'fixture',value:'12'}]);
});
