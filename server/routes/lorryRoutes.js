const express = require("express");
const router = express.Router();
const db = require("../db");

// ================= GET ALL LORRIES =================
router.get("/", (req, res) => {
  db.query("SELECT * FROM lorries", (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }

    res.json(result);
  });
});

// ================= ADD LORRY =================
router.post("/", (req, res) => {
  const { vehicleNo, model, capacity, status } = req.body;

  const sql =
    "INSERT INTO lorries (vehicle_no, model, capacity, status) VALUES (?, ?, ?, ?)";

  db.query(
    sql,
    [vehicleNo, model, capacity, status],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        message: "Lorry Added Successfully",
      });
    }
  );
});

// ================= EXPORT =================
module.exports = router;