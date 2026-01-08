const express = require("express");
const router = express.Router();
const fetch = require("node-fetch");

// =========================
// FORM REGISTER
// =========================
router.get("/register", (req, res) => {
  res.render("register", {
    mhs: null,
    message: null
  });
});

// =========================
// POST REGISTER
// =========================
router.post("/register", async (req, res) => {
  try {
    console.log("DATA DARI FORM:", req.body);

    const response = await fetch("http://localhost:8080/api/mahasiswa", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body)
    });

    const result = await response.json();

    // ❗ kalau backend error
    if (!response.ok) {
      return res.render("register", {
        mhs: null,
        message: "error"
      });
    }

    // ✅ sukses
    res.render("register", {
      mhs: req.body,
      message: "register"
    });

  } catch (err) {
    console.error(err);
    res.render("register", {
      mhs: null,
      message: "error"
    });
  }
});


// =========================
// DELETE VIA POST (WEB)
// =========================
router.post("/delete", async (req, res) => {
  const { nama } = req.body;

  try {
    const response = await fetch(
      `http://localhost:8080/api/mahasiswa/${encodeURIComponent(nama)}`,
      { method: "DELETE" }
    );

    if (!response.ok) {
      return res.render("register", {
        mhs: null,
        message: "error"
      });
    }

    res.render("register", {
      mhs: null,
      message: "delete"
    });

  } catch (err) {
    res.render("register", {
      mhs: null,
      message: "error"
    });
  }
});

module.exports = router;
