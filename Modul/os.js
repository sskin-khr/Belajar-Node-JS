// OS

const os = require('os');

console.log('OS Platform:', os.platform());   // win32, linux, darwin
console.log('Tipe OS:', os.type());           // Windows_NT, Linux, dll
console.log('Total Memory:', os.totalmem());  // dalam byte
console.log('Free Memory:', os.freemem());    // dalam byte
console.log('Home Dir:', os.homedir());       // direktori home user
