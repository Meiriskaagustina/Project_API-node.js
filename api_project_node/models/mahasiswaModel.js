const db = require("../config/db");

const Mahasiswa = {
  create: (data, callback) => {
    const sql = `
      INSERT INTO mahasiswa
      (nama, asal_sekolah, alamat_rumah, tanggal_lahir, umur, semester)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [
        data.nama,
        data.asal_sekolah,
        data.alamat_rumah,
        data.tanggal_lahir,
        data.umur,
        data.semester
      ],
      callback
    );
  },

  getAll: (callback) => {
    db.query("SELECT * FROM mahasiswa", callback);
  }
};

module.exports = Mahasiswa;
