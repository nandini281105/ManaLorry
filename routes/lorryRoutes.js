const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all lorries
router.get("/:id", (req, res) => {
  const sql = "SELECT * FROM lorries WHERE id = ?";

  db.query(sql, [req.params.id], (err, result) => {
    if (err) return res.status(500).json(err);

    if (result.length === 0) {
      return res.status(404).json({ message: "Lorry not found" });
    }

    res.json(result[0]);
  });
});