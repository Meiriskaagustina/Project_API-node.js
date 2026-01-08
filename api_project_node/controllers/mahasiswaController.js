const db = require("../config/db");

// GET semua mahasiswa
exports.getAllMahasiswa = (req, res) => {
  db.query("SELECT * FROM mahasiswa", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
};

// GET mahasiswa by nama
exports.getMahasiswaByNama = (req, res) => {
  const { nama } = req.params;

  db.query(
    "SELECT * FROM mahasiswa WHERE nama = ?",
    [nama],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};

// POST mahasiswa
exports.createMahasiswa = (req, res) => {
  const {
    nama,
    asal_sekolah,
    alamat_rumah,
    tanggal_lahir,
    umur,
    semester
  } = req.body;

  const sql = `
    INSERT INTO mahasiswa
    (nama, asal_sekolah, alamat_rumah, tanggal_lahir, umur, semester)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [nama, asal_sekolah, alamat_rumah, tanggal_lahir, umur, semester],
    (err, result) => {
      if (err) return res.status(500).json(err);

      res.json({
        message: "Mahasiswa berhasil diregistrasi",
        id: result.insertId
      });
    }
  );
};

// DELETE mahasiswa by nama
exports.deleteMahasiswa = (req, res) => {
  const { nama } = req.params;

  db.query(
    "DELETE FROM mahasiswa WHERE nama = ?",
    [nama],
    (err, result) => {
      if (err) return res.status(500).json(err);

      if (result.affectedRows === 0) {
        return res.status(404).json({
          message: "Mahasiswa tidak ditemukan"
        });
      }

      res.json({
        message: "Mahasiswa berhasil dihapus"
      });
    }
  );
};
