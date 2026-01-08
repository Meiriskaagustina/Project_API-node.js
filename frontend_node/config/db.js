const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",          // sesuaikan
  database: "api_project"
});

db.connect(err => {
  if (err) {
    console.error("MySQL error:", err);
  } else {
    console.log("MySQL connected (frontend)");
  }
});

module.exports = db;
