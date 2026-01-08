const express = require("express");
const app = express();
const path = require("path");

const registerRoutes = require("./routes/registerRoutes");

// middleware WAJIB
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// view engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// static
app.use(express.static(path.join(__dirname, "public")));

// ROUTES → HARUS BEGINI
app.use("/", registerRoutes);

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Frontend running at http://localhost:${PORT}`);
});
