const express = require("express");
const app = express();

app.use(express.json());

const dosenRoutes = require("./routes/dosen");
app.use("/dosen", dosenRoutes);

app.get("/", (req, res) => {
  res.send("SERVER DOSEN UNP AKTIF");
});

app.listen(3000, () => {
  console.log("SERVER JALAN DI http://localhost:3000");
});

