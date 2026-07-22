const express = require("express");
const router = express.Router();
const db = require("../db");

// Get all trips
router.get("/", (req, res) => {
  db.query("SELECT * FROM trips", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// Add trip
router.post("/", (req, res) => {

  const {
    source,
    destination,
    driver_id,
    lorry_id,
    trip_date,
    status
  } = req.body;

  const sql = `
    INSERT INTO trips
    (source,destination,driver_id,lorry_id,trip_date,status)
    VALUES (?,?,?,?,?,?)
  `;

  db.query(
    sql,
    [
      source,
      destination,
      driver_id,
      lorry_id,
      trip_date,
      status
    ],
    (err) => {

      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Trip Added Successfully"
      });

    }
  );

});

module.exports = router;