// ====== Tugas 6 Web Server ======
const http = require('http');

// Data MotoGP
const motoGP = [
  { circuit: 'Losail', location: 'Qatar', winner: { firstName: 'Andrea', lastName: 'Dovizioso', country: 'Italy' } },
  { circuit: 'Autodromo', location: 'Argentine', winner: { firstName: 'Cal', lastName: 'Crutchlow', country: 'UK' } },
  { circuit: 'De Jerez', location: 'Spain', winner: { firstName: 'Valentino', lastName: 'Rossi', country: 'Italy' } },
  { circuit: 'Mugello', location: 'Italy', winner: { firstName: 'Andrea', lastName: 'Dovizioso', country: 'Italy' } }
];

// Fungsi untuk mengelompokkan data berdasarkan country
function groupByCountry(data) {
  const result = {};
  data.forEach(item => {
    const country = item.winner.country;
    if (!result[country]) result[country] = [];
    result[country].push(item);
  });
  return result;
}

// Fungsi untuk mengelompokkan data berdasarkan nama pemenang (firstName)
function groupByName(data) {
  const result = {};
  data.forEach(item => {
    const name = item.winner.firstName;
    if (!result[name]) result[name] = [];
    result[name].push(item);
  });
  return result;
}

// Membuat server
const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });

  if (req.url === '/') {
    // Tampilkan semua data
    res.end(JSON.stringify(motoGP, null, 2));
  } else if (req.url === '/country') {
    // Tampilkan data berdasarkan country
    res.end(JSON.stringify(groupByCountry(motoGP), null, 2));
  } else if (req.url === '/name') {
    // Tampilkan data berdasarkan nama pemenang
    res.end(JSON.stringify(groupByName(motoGP), null, 2));
  } else {
    // Bad request untuk URL selain di atas
    res.writeHead(400, { 'Content-Type': 'text/plain' });
    res.end('Bad Request');
  }
});

// Menjalankan server di port 8000
server.listen(8000, () => {
  console.log('Server berjalan di http://localhost:8000');
});
