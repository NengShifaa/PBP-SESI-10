const express = require("express");
const router = express.Router();
const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "dosen_unp"
});

router.get("/", (req, res) => {
  const { prodi, gender, sort, page = 1, limit = 5 } = req.query;

  let sql = "SELECT * FROM dosen WHERE 1=1";

  if (prodi) sql += ` AND prodi='${prodi}'`;
  if (gender) sql += ` AND gender='${gender}'`;

  if (sort === "nama_asc") sql += " ORDER BY nama_dosen ASC";
  if (sort === "nama_desc") sql += " ORDER BY nama_dosen DESC";

  const start = (page - 1) * limit;
  sql += ` LIMIT ${start}, ${limit}`;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

router.get("/:nidn", (req, res) => {
  const { nidn } = req.params;

  db.query(
    "SELECT * FROM dosen WHERE nidn=?",
    [nidn],
    (err, result) => {
      if (err) return res.status(500).json(err);
      if (result.length === 0) return res.status(404).json({ message: "NIDN tidak ditemukan" });
      res.json(result[0]);
    }
  );
});

router.post("/", (req, res) => {
  const { nidn, nama_dosen, gender, prodi, email } = req.body;

  db.query(
    "INSERT INTO dosen VALUES (?,?,?,?,?)",
    [nidn, nama_dosen, gender, prodi, email],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({
        message: "DATA DOSEN UNP BERHASIL DITAMBAHKAN",
        data: req.body
      });
    }
  );
});

router.put("/:nidn", (req, res) => {
  const { nidn } = req.params;
  const { nama_dosen, gender, prodi, email } = req.body;

  db.query(
    "UPDATE dosen SET nama_dosen=?, gender=?, prodi=?, email=? WHERE nidn=?",
    [nama_dosen, gender, prodi, email, nidn],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json({
        message: "UPDATE DOSEN UNP BERHASIL",
        nidn: nidn
      });
    }
  );
});

router.delete("/:nidn", (req, res) => {
  const { nidn } = req.params;

  db.query("DELETE FROM dosen WHERE nidn=?", [nidn], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({
      message: "DATA DOSEN UNP BERHASIL DIHAPUS",
      nidn: nidn
    });
  });
});

module.exports = router;
