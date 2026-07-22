const db = require("../db");

// GET /api/dashboard/stats
const getStats = (req, res) => {
  const queries = {
    totalDrivers: "SELECT COUNT(*) AS count FROM drivers",
    activeDrivers: "SELECT COUNT(*) AS count FROM drivers WHERE status = 'active'",
    totalLorries: "SELECT COUNT(*) AS count FROM lorries",
    availableLorries: "SELECT COUNT(*) AS count FROM lorries WHERE status = 'available'",
    runningLorries: "SELECT COUNT(*) AS count FROM lorries WHERE status = 'running'",
    maintenanceLorries: "SELECT COUNT(*) AS count FROM lorries WHERE status = 'maintenance'",
    totalTrips: "SELECT COUNT(*) AS count FROM trips",
    runningTrips: "SELECT COUNT(*) AS count FROM trips WHERE status = 'running'",
    completedTrips: "SELECT COUNT(*) AS count FROM trips WHERE status = 'completed'",
    pendingTrips: "SELECT COUNT(*) AS count FROM trips WHERE status = 'pending'",
    totalCustomers: "SELECT COUNT(*) AS count FROM customers",
    totalRevenue: "SELECT COALESCE(SUM(amount),0) AS total FROM payments WHERE status = 'completed'",
    pendingRevenue: "SELECT COALESCE(SUM(amount),0) AS total FROM payments WHERE status = 'pending'",
    totalExpenses: "SELECT COALESCE(SUM(amount),0) AS total FROM expenses",
    monthlyFuelCost: "SELECT COALESCE(SUM(total_cost),0) AS total FROM fuel WHERE MONTH(entry_date) = MONTH(CURDATE()) AND YEAR(entry_date) = YEAR(CURDATE())",
  };

  const results = {};
  const keys = Object.keys(queries);
  let completed = 0;

  keys.forEach((key) => {
    db.query(queries[key], (err, rows) => {
      if (!err) {
        results[key] = rows[0].count !== undefined ? rows[0].count : rows[0].total;
      } else {
        results[key] = 0;
      }
      completed++;
      if (completed === keys.length) {
        results.profit = results.totalRevenue - results.totalExpenses;
        res.json(results);
      }
    });
  });
};

// GET /api/dashboard/recent-trips
const getRecentTrips = (req, res) => {
  const sql = `
    SELECT t.id, t.source, t.destination, t.status, t.trip_date,
           d.full_name AS driver_name, l.vehicle_no
    FROM trips t
    JOIN drivers d ON t.driver_id = d.id
    JOIN lorries l ON t.lorry_id = l.id
    ORDER BY t.created_at DESC LIMIT 5
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching recent trips" });
    res.json(results);
  });
};

// GET /api/dashboard/recent-activity
const getRecentActivity = (req, res) => {
  const sql = `
    SELECT action, module, details, created_at
    FROM activity_logs ORDER BY created_at DESC LIMIT 10
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching activity" });
    res.json(results);
  });
};

// GET /api/dashboard/monthly-trips
const getMonthlyTrips = (req, res) => {
  const sql = `
    SELECT MONTH(trip_date) AS month, COUNT(*) AS count
    FROM trips WHERE YEAR(trip_date) = YEAR(CURDATE())
    GROUP BY MONTH(trip_date) ORDER BY month
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching monthly trips" });
    res.json(results);
  });
};

module.exports = { getStats, getRecentTrips, getRecentActivity, getMonthlyTrips };
