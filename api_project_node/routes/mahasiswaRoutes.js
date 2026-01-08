const express = require("express");
const router = express.Router();

const {
  getAllMahasiswa,
  getMahasiswaByNama,
  createMahasiswa,
  deleteMahasiswa
} = require("../controllers/mahasiswaController");

router.get("/mahasiswa", getAllMahasiswa);
router.get("/mahasiswa/:nama", getMahasiswaByNama);
router.post("/mahasiswa", createMahasiswa);
router.delete("/mahasiswa/:nama", deleteMahasiswa);

module.exports = router;
