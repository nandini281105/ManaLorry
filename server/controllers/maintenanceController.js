const db = require("../db");

const getAll = (req, res) => {
  const { lorry_id = "", status = "", page = 1, limit = 10 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);
  let where = "WHERE 1=1";
  const params = [];
  if (lorry_id) { where += " AND m.lorry_id = ?"; params.push(lorry_id); }
  if (status) { where += " AND m.status = ?"; params.push(status); }

  const countSql = `SELECT COUNT(*) AS total FROM maintenance m ${where}`;
  db.query(countSql, params, (err, countResult) => {
    if (err) return res.status(500).json({ message: "Error" });
    const sql = `
      SELECT m.*, l.vehicle_no, l.model AS lorry_model
      FROM maintenance m JOIN lorries l ON m.lorry_id = l.id
      ${where} ORDER BY m.service_date DESC LIMIT ? OFFSET ?
    `;
    db.query(sql, [...params, parseInt(limit), offset], (err2, results) => {
      if (err2) return res.status(500).json({ message: "Error fetching maintenance" });
      res.json({ data: results, total: countResult[0].total, page: parseInt(page) });
    });
  });
};

const create = (req, res) => {
  const { lorry_id, service_date, service_type, description, cost, vendor_name, next_service_date } = req.body;
  if (!lorry_id || !service_date) return res.status(400).json({ message: "Lorry and service date required" });
  const sql = `INSERT INTO maintenance (lorry_id,service_date,service_type,description,cost,vendor_name,next_service_date)
               VALUES (?,?,?,?,?,?,?)`;
  db.query(sql, [lorry_id, service_date, service_type||"routine", description||null, cost||0,
    vendor_name||null, next_service_date||null], (err, result) => {
    if (err) return res.status(500).json({ message: "Error adding maintenance" });
    // Update lorry status to maintenance
    db.query("UPDATE lorries SET status='maintenance' WHERE id=?", [lorry_id]);
    res.status(201).json({ message: "Maintenance record added", id: result.insertId });
  });
};

const update = (req, res) => {
  const { service_date, service_type, description, cost, vendor_name, next_service_date, status } = req.body;
  const sql = `UPDATE maintenance SET service_date=?,service_type=?,description=?,cost=?,vendor_name=?,next_service_date=?,status=? WHERE id=?`;
  db.query(sql, [service_date, service_type, description||null, cost||0, vendor_name||null,
    next_service_date||null, status, req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Error updating maintenance" });
    res.json({ message: "Maintenance updated" });
  });
};

const remove = (req, res) => {
  db.query("DELETE FROM maintenance WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Error deleting maintenance" });
    res.json({ message: "Maintenance record deleted" });
  });
};

module.exports = { getAll, create, update, remove };
