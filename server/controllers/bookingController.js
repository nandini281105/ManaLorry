const db = require("../db");

const getAll = (req, res) => {
  const { status = "", page = 1, limit = 10 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);
  let where = "WHERE 1=1";
  const params = [];
  if (status) { where += " AND b.status = ?"; params.push(status); }

  const countSql = `SELECT COUNT(*) AS total FROM bookings b ${where}`;
  db.query(countSql, params, (err, countResult) => {
    if (err) return res.status(500).json({ message: "Error" });
    const sql = `
      SELECT b.*, c.full_name AS customer_name, c.phone AS customer_phone, c.company_name
      FROM bookings b JOIN customers c ON b.customer_id = c.id
      ${where} ORDER BY b.created_at DESC LIMIT ? OFFSET ?
    `;
    db.query(sql, [...params, parseInt(limit), offset], (err2, results) => {
      if (err2) return res.status(500).json({ message: "Error fetching bookings" });
      res.json({ data: results, total: countResult[0].total, page: parseInt(page) });
    });
  });
};

const getOne = (req, res) => {
  const sql = `SELECT b.*, c.full_name AS customer_name, c.phone AS customer_phone
               FROM bookings b JOIN customers c ON b.customer_id=c.id WHERE b.id=?`;
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ message: "Error" });
    if (results.length === 0) return res.status(404).json({ message: "Booking not found" });
    res.json(results[0]);
  });
};

const create = (req, res) => {
  const { customer_id, source, destination, distance, cargo_type, cargo_weight, booking_date, trip_date, notes } = req.body;
  if (!customer_id || !source || !destination || !booking_date || !trip_date) {
    return res.status(400).json({ message: "Required fields missing" });
  }
  const sql = `INSERT INTO bookings (customer_id,source,destination,distance,cargo_type,cargo_weight,booking_date,trip_date,notes)
               VALUES (?,?,?,?,?,?,?,?,?)`;
  db.query(sql, [customer_id, source, destination, distance||null, cargo_type||null,
    cargo_weight||null, booking_date, trip_date, notes||null], (err, result) => {
    if (err) return res.status(500).json({ message: "Error creating booking" });
    res.status(201).json({ message: "Booking created successfully", id: result.insertId });
  });
};

const updateStatus = (req, res) => {
  const { status } = req.body;
  db.query("UPDATE bookings SET status=? WHERE id=?", [status, req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Error updating booking" });
    res.json({ message: `Booking ${status} successfully` });
  });
};

const remove = (req, res) => {
  db.query("DELETE FROM bookings WHERE id=?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: "Error deleting booking" });
    res.json({ message: "Booking deleted" });
  });
};

module.exports = { getAll, getOne, create, updateStatus, remove };
