const db = require("../db");

// GET /api/drivers?search=&status=&page=&limit=
const getAll = (req, res) => {
  const { search = "", status = "", page = 1, limit = 10 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);

  let where = "WHERE 1=1";
  const params = [];

  if (search) {
    where += " AND (full_name LIKE ? OR phone LIKE ? OR license_number LIKE ?)";
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (status) {
    where += " AND status = ?";
    params.push(status);
  }

  const countSql = `SELECT COUNT(*) AS total FROM drivers ${where}`;
  db.query(countSql, params, (err, countResult) => {
    if (err) return res.status(500).json({ message: "Error counting drivers" });
    const total = countResult[0].total;

    const sql = `SELECT * FROM drivers ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`;
    db.query(sql, [...params, parseInt(limit), offset], (err2, results) => {
      if (err2) return res.status(500).json({ message: "Error fetching drivers" });
      res.json({ data: results, total, page: parseInt(page), limit: parseInt(limit) });
    });
  });
};

// GET /api/drivers/:id
const getOne = (req, res) => {
  db.query("SELECT * FROM drivers WHERE id = ?", [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching driver" });
    if (results.length === 0) return res.status(404).json({ message: "Driver not found" });
    res.json(results[0]);
  });
};

// POST /api/drivers
const create = (req, res) => {
  const { full_name, phone, email, license_number, license_expiry, address, status, salary, blood_group, emergency_contact } = req.body;

  if (!full_name || !phone || !license_number) {
    return res.status(400).json({ message: "Name, phone, and license number are required" });
  }

  const sql = `INSERT INTO drivers (full_name,phone,email,license_number,license_expiry,address,status,salary,blood_group,emergency_contact)
               VALUES (?,?,?,?,?,?,?,?,?,?)`;
  db.query(sql, [full_name, phone, email || null, license_number, license_expiry || null, address || null,
    status || "active", salary || 0, blood_group || null, emergency_contact || null], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") return res.status(400).json({ message: "License number already exists" });
      return res.status(500).json({ message: "Error creating driver" });
    }
    res.status(201).json({ message: "Driver added successfully", id: result.insertId });
  });
};

// PUT /api/drivers/:id
const update = (req, res) => {
  const { full_name, phone, email, license_number, license_expiry, address, status, salary, blood_group, emergency_contact, attendance_status } = req.body;
  const sql = `UPDATE drivers SET full_name=?,phone=?,email=?,license_number=?,license_expiry=?,address=?,
               status=?,salary=?,blood_group=?,emergency_contact=?,attendance_status=? WHERE id=?`;
  db.query(sql, [full_name, phone, email || null, license_number, license_expiry || null, address || null,
    status, salary, blood_group || null, emergency_contact || null, attendance_status || "present", req.params.id],
    (err) => {
      if (err) return res.status(500).json({ message: "Error updating driver" });
      res.json({ message: "Driver updated successfully" });
    });
};

// DELETE /api/drivers/:id
const remove = (req, res) => {
  db.query("DELETE FROM drivers WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: "Error deleting driver" });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Driver not found" });
    res.json({ message: "Driver deleted successfully" });
  });
};

// GET /api/drivers/count
const getCount = (req, res) => {
  db.query("SELECT COUNT(*) AS total FROM drivers", (err, results) => {
    if (err) return res.status(500).json({ message: "Error" });
    res.json(results[0]);
  });
};

module.exports = { getAll, getOne, create, update, remove, getCount };
