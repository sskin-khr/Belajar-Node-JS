// Membaca file 

const fs = require('fs');

fs.readFile('./data.txt', 'utf8', (err, data) => {
  if (err) throw err;
  console.log(data);
});

// Menulis file

fs.writeFile('./output.txt', 'Ini isi file baru', (err) => {
  if (err) throw err;
  console.log('File berhasil ditulis!');
});

// Menambahkan konten ke file

fs.appendFile('./output.txt', '\nBaris tambahan', (err) => {
  if (err) throw err;
  console.log('Konten berhasil ditambahkan!');
});

// Mengecek file ada atau tidak

const exists = fs.existsSync('./output.txt');
console.log('Apakah file ada?', exists);
