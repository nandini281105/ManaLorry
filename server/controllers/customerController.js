const db = require("../db");

const getAll = (req, res) => {
  const { search = "", page = 1, limit = 10 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);
  let where = "WHERE 1=1";
  const params = [];
  if (search) {
    where += " AND (full_name LIKE ? OR phone LIKE ? OR company_name LIKE ? OR email LIKE ?)";
    params.push(`%${search}%`, `%${search}%`, `%${search}%`, `%${search}%`);
  }
  const countSql = `SELECT COUNT(*) AS total FROM customers ${where}`;
  db.query(countSql, params, (err, countResult) => {
    if (err) return res.status(500).json({ message: "Error" });
    const sql = `SELECT * FROM customers ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`;
    db.query(sql, [...params, parseInt(limit), offset], (err2, results) => {
      if (err2) return res.status(500).json({ message: "Error fetching customers" });
      res.json({ data: results, total: countResult[0].total, page: parseInt(page), limit: parseInt(limit) });
    });
  });
};

const getOne = (req, res) => {
  db.query("SELECT * FROM customers WHERE id = ?", [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ message: "Error" });
    if (results.length === 0) return res.status(404).json({ message: "Customer not found" });
    res.json(results[0]);
  });
};

const create = (req, res) => {
  const { full_name, company_name, phone, email, address, gst_number } = req.body;
  if (!full_name || !phone) return res.status(400).json({ message: "Name and phone are required" });
  const sql = `INSERT INTO customers (full_name,company_name,phone,email,address,gst_number) VALUES (?,?,?,?,?,?)`;
  db.query(sql, [full_name, company_name||null, phone, email||null, address||null, gst_number||null], (err, result) => {
    if (err) return res.status(500).json({ message: "Error creating customer" });
    res.status(201).json({ message: "Customer added successfully", id: result.insertId });
  });
};

const update = (req, res) => {
  const { full_name, company_name, phone, email, address, gst_number } = req.body;
  const sql = `UPDATE customers SET full_name=?,company_name=?,phone=?,email=?,address=?,gst_number=? WHERE id=?`;
  db.query(sql, [full_name, company_name||null, phone, email||null, address||null, gst_number||null, req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Error updating customer" });
    res.json({ message: "Customer updated successfully" });
  });
};

const remove = (req, res) => {
  db.query("DELETE FROM customers WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: "Error deleting customer" });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Customer not found" });
    res.json({ message: "Customer deleted successfully" });
  });
};

const getHistory = (req, res) => {
  const sql = `
    SELECT t.id, t.source, t.destination, t.trip_date, t.status,
           p.amount, p.status AS payment_status
    FROM bookings b
    LEFT JOIN trips t ON b.id = t.booking_id
    LEFT JOIN payments p ON p.booking_id = b.id
    WHERE b.customer_id = ? ORDER BY b.created_at DESC
  `;
  db.query(sql, [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching history" });
    res.json(results);
  });
};

module.exports = { getAll, getOne, create, update, remove, getHistory };
