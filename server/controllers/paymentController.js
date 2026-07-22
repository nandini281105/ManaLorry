const db = require("../db");

const getAll = (req, res) => {
  const { status = "", page = 1, limit = 10 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);
  let where = "WHERE 1=1";
  const params = [];
  if (status) { where += " AND p.status = ?"; params.push(status); }

  const countSql = `SELECT COUNT(*) AS total FROM payments p ${where}`;
  db.query(countSql, params, (err, countResult) => {
    if (err) return res.status(500).json({ message: "Error" });
    const sql = `
      SELECT p.*, c.full_name AS customer_name, t.source, t.destination
      FROM payments p
      JOIN customers c ON p.customer_id = c.id
      LEFT JOIN trips t ON p.trip_id = t.id
      ${where} ORDER BY p.created_at DESC LIMIT ? OFFSET ?
    `;
    db.query(sql, [...params, parseInt(limit), offset], (err2, results) => {
      if (err2) return res.status(500).json({ message: "Error fetching payments" });
      res.json({ data: results, total: countResult[0].total, page: parseInt(page) });
    });
  });
};

const create = (req, res) => {
  const { trip_id, booking_id, customer_id, amount, payment_date, payment_method, status, invoice_no, notes } = req.body;
  if (!customer_id || !amount || !payment_date) return res.status(400).json({ message: "Customer, amount, date required" });
  const sql = `INSERT INTO payments (trip_id,booking_id,customer_id,amount,payment_date,payment_method,status,invoice_no,notes)
               VALUES (?,?,?,?,?,?,?,?,?)`;
  db.query(sql, [trip_id||null, booking_id||null, customer_id, amount, payment_date,
    payment_method||"cash", status||"pending", invoice_no||null, notes||null], (err, result) => {
    if (err) return res.status(500).json({ message: "Error creating payment" });
    res.status(201).json({ message: "Payment recorded successfully", id: result.insertId });
  });
};

const update = (req, res) => {
  const { amount, payment_date, payment_method, status, receipt_no } = req.body;
  const sql = `UPDATE payments SET amount=?,payment_date=?,payment_method=?,status=?,receipt_no=? WHERE id=?`;
  db.query(sql, [amount, payment_date, payment_method, status, receipt_no||null, req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Error updating payment" });
    res.json({ message: "Payment updated successfully" });
  });
};

const remove = (req, res) => {
  db.query("DELETE FROM payments WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Error deleting payment" });
    res.json({ message: "Payment deleted" });
  });
};

const getSummary = (req, res) => {
  const sql = `
    SELECT 
      SUM(CASE WHEN status='completed' THEN amount ELSE 0 END) AS totalRevenue,
      SUM(CASE WHEN status='pending' THEN amount ELSE 0 END) AS pendingRevenue,
      COUNT(CASE WHEN status='completed' THEN 1 END) AS completedCount,
      COUNT(CASE WHEN status='pending' THEN 1 END) AS pendingCount
    FROM payments
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching summary" });
    res.json(results[0]);
  });
};

module.exports = { getAll, create, update, remove, getSummary };
