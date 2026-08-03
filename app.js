console.log("Halo, ini adalah file JavaScript pertama kita di Node.js!");

const sapa = require('./halo');

sapa('SantriKoding'); // Output: Halo, SantriKoding!

const user = require('./user');

console.log(user.nama); // Output: Budi
