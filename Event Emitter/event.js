const EventEmitter = require('events');

const emitter = new EventEmitter();

// Mendaftarkan listener untuk event 'salam'
emitter.on('salam', (nama) => {
  console.log(`Halo, ${nama}!`);
});

// Memicu event 'salam'
emitter.emit('salam', 'SantriKoding');


// Mendaftarkan beberapa listener

emitter.on('pesan', () => {
  console.log('Pesan pertama diterima.');
});

emitter.on('pesan', () => {
  console.log('Pesan kedua diterima.');
});

emitter.emit('pesan');

// Menghapus listener

const salamHandler = (nama) => {
  console.log(`Hai, ${nama}!`);
};

emitter.on('salam', salamHandler);
emitter.emit('salam', 'Andi');

emitter.off('salam', salamHandler);
emitter.emit('salam', 'Budi'); // Tidak akan menampilkan apa-apa
