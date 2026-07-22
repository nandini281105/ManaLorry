const express = require("express");
const router = express.Router();
const db = require("../db");

// GET /api/cleaner/dashboard
router.get("/dashboard", (req, res) => {
  res.json({
    message: "Cleaner Dashboard Data",
    cleanerName: req.user?.username || "Cleaner",
    assignedTripsCount: 3,
    completedTripsCount: 15,
    pendingTasksCount: 5,
  });
});

// GET /api/cleaner/assigned-trips
router.get("/assigned-trips", (req, res) => {
  const sql = `
    SELECT t.*, l.vehicle_no, l.model
    FROM trips t
    LEFT JOIN lorries l ON t.lorry_id = l.id
    ORDER BY t.created_at DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err.message });
    res.json({ success: true, data: results });
  });
});

// GET /api/cleaner/maintenance
router.get("/maintenance", (req, res) => {
  const sql = "SELECT * FROM maintenance ORDER BY created_at DESC";
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err.message });
    res.json({ success: true, data: results });
  });
});

module.exports = router;
