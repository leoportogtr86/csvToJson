const csv = require('csvtojson');

function convertCsv(text) {
    return csv().fromString(text);
}

if (require.main === module) {
    const path = process.argv[2] || 'src/data/dados.csv';
    csv().fromFile(path).then(json => console.log(json)).catch(() => {
        console.error('Falha ao ler CSV');
        process.exitCode = 1;
    });
}
module.exports = { convertCsv };
