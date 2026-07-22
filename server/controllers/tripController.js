const db = require("../db");

const getAll = (req, res) => {
  const { search = "", status = "", page = 1, limit = 10 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);
  let where = "WHERE 1=1";
  const params = [];

  if (search) {
    where += " AND (t.source LIKE ? OR t.destination LIKE ? OR d.full_name LIKE ? OR l.vehicle_no LIKE ?)";
    params.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (status) { where += " AND t.status = ?"; params.push(status); }

  const countSql = `SELECT COUNT(*) AS total FROM trips t JOIN drivers d ON t.driver_id=d.id JOIN lorries l ON t.lorry_id=l.id ${where}`;
  db.query(countSql, params, (err, countResult) => {
    if (err) return res.status(500).json({ message: "Error" });
    const total = countResult[0].total;
    const sql = `
      SELECT t.*, d.full_name AS driver_name, d.phone AS driver_phone,
             l.vehicle_no, l.model AS lorry_model
      FROM trips t
      JOIN drivers d ON t.driver_id = d.id
      JOIN lorries l ON t.lorry_id = l.id
      ${where} ORDER BY t.created_at DESC LIMIT ? OFFSET ?
    `;
    db.query(sql, [...params, parseInt(limit), offset], (err2, results) => {
      if (err2) return res.status(500).json({ message: "Error fetching trips" });
      res.json({ data: results, total, page: parseInt(page), limit: parseInt(limit) });
    });
  });
};

const getOne = (req, res) => {
  const sql = `
    SELECT t.*, d.full_name AS driver_name, d.phone AS driver_phone,
           l.vehicle_no, l.model AS lorry_model
    FROM trips t
    JOIN drivers d ON t.driver_id = d.id
    JOIN lorries l ON t.lorry_id = l.id
    WHERE t.id = ?
  `;
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ message: "Error" });
    if (results.length === 0) return res.status(404).json({ message: "Trip not found" });
    res.json(results[0]);
  });
};

const create = (req, res) => {
  const { booking_id, driver_id, lorry_id, source, destination, distance, trip_date, estimated_arrival, status, notes } = req.body;
  if (!driver_id || !lorry_id || !source || !destination || !trip_date) {
    return res.status(400).json({ message: "Driver, lorry, source, destination, and date are required" });
  }
  const sql = `INSERT INTO trips (booking_id,driver_id,lorry_id,source,destination,distance,trip_date,estimated_arrival,status,notes)
               VALUES (?,?,?,?,?,?,?,?,?,?)`;
  db.query(sql, [booking_id||null, driver_id, lorry_id, source, destination, distance||null,
    trip_date, estimated_arrival||null, status||"pending", notes||null], (err, result) => {
    if (err) return res.status(500).json({ message: "Error creating trip", error: err.message });
    // Update lorry status to running
    if (status === "running" || !status) {
      db.query("UPDATE lorries SET status='running' WHERE id=?", [lorry_id]);
      db.query("UPDATE drivers SET status='on_trip' WHERE id=?", [driver_id]);
    }
    res.status(201).json({ message: "Trip created successfully", id: result.insertId });
  });
};

const update = (req, res) => {
  const { driver_id, lorry_id, source, destination, distance, trip_date, estimated_arrival, actual_arrival, status, notes } = req.body;
  const sql = `UPDATE trips SET driver_id=?,lorry_id=?,source=?,destination=?,distance=?,trip_date=?,
               estimated_arrival=?,actual_arrival=?,status=?,notes=? WHERE id=?`;
  db.query(sql, [driver_id, lorry_id, source, destination, distance||null, trip_date,
    estimated_arrival||null, actual_arrival||null, status, notes||null, req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Error updating trip" });
    // If completed, set lorry back to available
    if (status === "completed" || status === "cancelled") {
      db.query("UPDATE lorries SET status='available' WHERE id=?", [lorry_id]);
      db.query("UPDATE drivers SET status='active' WHERE id=?", [driver_id]);
    }
    res.json({ message: "Trip updated successfully" });
  });
};

const remove = (req, res) => {
  db.query("DELETE FROM trips WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: "Error deleting trip" });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Trip not found" });
    res.json({ message: "Trip deleted successfully" });
  });
};

module.exports = { getAll, getOne, create, update, remove };
