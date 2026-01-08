const express = require("express");
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const mahasiswaRoutes = require("./routes/mahasiswaRoutes");
app.use("/api", mahasiswaRoutes);

app.listen(8080, () => {
  console.log("API jalan di http://localhost:8080");
});
