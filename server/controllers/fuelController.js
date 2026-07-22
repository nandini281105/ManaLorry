const db = require("../db");

const getAll = (req, res) => {
  const { lorry_id = "", page = 1, limit = 10 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);
  let where = "WHERE 1=1";
  const params = [];
  if (lorry_id) { where += " AND f.lorry_id = ?"; params.push(lorry_id); }

  const countSql = `SELECT COUNT(*) AS total FROM fuel f ${where}`;
  db.query(countSql, params, (err, countResult) => {
    if (err) return res.status(500).json({ message: "Error" });
    const sql = `
      SELECT f.*, l.vehicle_no, l.model AS lorry_model, d.full_name AS driver_name
      FROM fuel f
      JOIN lorries l ON f.lorry_id = l.id
      LEFT JOIN drivers d ON f.driver_id = d.id
      ${where} ORDER BY f.entry_date DESC LIMIT ? OFFSET ?
    `;
    db.query(sql, [...params, parseInt(limit), offset], (err2, results) => {
      if (err2) return res.status(500).json({ message: "Error fetching fuel records" });
      res.json({ data: results, total: countResult[0].total, page: parseInt(page) });
    });
  });
};

const create = (req, res) => {
  const { lorry_id, trip_id, driver_id, litres, cost_per_litre, odometer_reading, entry_date, fuel_station, notes } = req.body;
  if (!lorry_id || !litres || !cost_per_litre || !entry_date) return res.status(400).json({ message: "Lorry, litres, cost, date required" });
  const total_cost = parseFloat(litres) * parseFloat(cost_per_litre);
  const sql = `INSERT INTO fuel (lorry_id,trip_id,driver_id,litres,cost_per_litre,total_cost,odometer_reading,entry_date,fuel_station,notes)
               VALUES (?,?,?,?,?,?,?,?,?,?)`;
  db.query(sql, [lorry_id, trip_id||null, driver_id||null, litres, cost_per_litre, total_cost,
    odometer_reading||null, entry_date, fuel_station||null, notes||null], (err, result) => {
    if (err) return res.status(500).json({ message: "Error recording fuel" });
    res.status(201).json({ message: "Fuel entry recorded", id: result.insertId, total_cost });
  });
};

const remove = (req, res) => {
  db.query("DELETE FROM fuel WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Error deleting fuel record" });
    res.json({ message: "Fuel record deleted" });
  });
};

const getAnalytics = (req, res) => {
  const sql = `
    SELECT l.vehicle_no, SUM(f.litres) AS total_litres, SUM(f.total_cost) AS total_cost,
           COUNT(f.id) AS fill_count
    FROM fuel f JOIN lorries l ON f.lorry_id = l.id
    GROUP BY l.id, l.vehicle_no ORDER BY total_cost DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching analytics" });
    res.json(results);
  });
};

module.exports = { getAll, create, remove, getAnalytics };
