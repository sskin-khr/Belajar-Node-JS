// Path

const path = require('path');

console.log(path.basename(__filename));   // Nama file saat ini
console.log(path.dirname(__filename));    // Direktori file
console.log(path.extname(__filename));    // Ekstensi file
console.log(path.join(__dirname, 'data', 'file.txt')); // Gabung path
