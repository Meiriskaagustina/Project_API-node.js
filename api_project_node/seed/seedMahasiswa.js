const db = require("../config/db");

// daftar nama Indonesia (normal)
const namaDepan = [
  "Ahmad", "Muhammad", "Andi", "Budi", "Dedi", "Eko", "Fajar", "Rizki",
  "Agus", "Rian", "Asep", "Rudi", "Hendra", "Irfan", "Yusuf",
  "Siti", "Aisyah", "Nur", "Putri", "Dewi", "Fitri", "Aulia",
  "Nabila", "Intan", "Rina", "Lestari"
];

const namaBelakang = [
  "Saputra", "Pratama", "Wijaya", "Santoso", "Hidayat",
  "Maulana", "Ramadhan", "Setiawan", "Firmansyah",
  "Kurniawan", "Purnama", "Suryani", "Utami"
];

// asal sekolah Indonesia
const sekolah = [
  "SMA Negeri 1 Jakarta",
  "SMA Negeri 2 Bandung",
  "SMA Negeri 3 Surabaya",
  "SMA Negeri 4 Semarang",
  "SMA Negeri 5 Medan",
  "SMK Negeri 1 Yogyakarta",
  "SMK Negeri 2 Malang",
  "SMA Negeri 6 Palembang",
  "SMA Negeri 7 Makassar"
];

// alamat Indonesia
const alamat = [
  "Jl. Merdeka No. 10, Jakarta",
  "Jl. Sudirman No. 25, Bandung",
  "Jl. Ahmad Yani No. 12, Surabaya",
  "Jl. Diponegoro No. 8, Semarang",
  "Jl. Gatot Subroto No. 15, Medan",
  "Jl. Malioboro No. 1, Yogyakarta",
  "Jl. Ijen No. 22, Malang",
  "Jl. Veteran No. 5, Palembang",
  "Jl. Pettarani No. 9, Makassar"
];

function random(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

async function seedMahasiswa() {
  const data = [];

  for (let i = 0; i < 100; i++) {
    const namaLengkap =
      random(namaDepan) + " " + random(namaBelakang) + " " + (i + 1);

    data.push([
      namaLengkap,
      random(sekolah),
      random(alamat),
      new Date(1998 + Math.floor(Math.random() * 8), Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1),
      18 + Math.floor(Math.random() * 8),
      1 + Math.floor(Math.random() * 8)
    ]);
  }

  const sql = `
    INSERT INTO mahasiswa
    (nama, asal_sekolah, alamat_rumah, tanggal_lahir, umur, semester)
    VALUES ?
  `;

  db.query(sql, [data], (err) => {
    if (err) {
      console.error("Seeder error:", err);
      process.exit(1);
    }

    console.log("100 data mahasiswa Indonesia berhasil ditambahkan");
    process.exit(0);
  });
}

seedMahasiswa();
