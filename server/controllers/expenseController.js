const db = require("../db");

const getAll = (req, res) => {
  const { category = "", from_date = "", to_date = "", page = 1, limit = 10 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);
  let where = "WHERE 1=1";
  const params = [];
  if (category) { where += " AND category = ?"; params.push(category); }
  if (from_date) { where += " AND expense_date >= ?"; params.push(from_date); }
  if (to_date) { where += " AND expense_date <= ?"; params.push(to_date); }

  const countSql = `SELECT COUNT(*) AS total FROM expenses ${where}`;
  db.query(countSql, params, (err, countResult) => {
    if (err) return res.status(500).json({ message: "Error" });
    const sql = `
      SELECT e.*, l.vehicle_no, d.full_name AS driver_name
      FROM expenses e
      LEFT JOIN lorries l ON e.lorry_id = l.id
      LEFT JOIN drivers d ON e.driver_id = d.id
      ${where} ORDER BY expense_date DESC LIMIT ? OFFSET ?
    `;
    db.query(sql, [...params, parseInt(limit), offset], (err2, results) => {
      if (err2) return res.status(500).json({ message: "Error fetching expenses" });
      res.json({ data: results, total: countResult[0].total, page: parseInt(page) });
    });
  });
};

const create = (req, res) => {
  const { category, amount, expense_date, description, lorry_id, trip_id, driver_id } = req.body;
  if (!category || !amount || !expense_date) return res.status(400).json({ message: "Category, amount, date required" });
  const sql = `INSERT INTO expenses (category,amount,expense_date,description,lorry_id,trip_id,driver_id) VALUES (?,?,?,?,?,?,?)`;
  db.query(sql, [category, amount, expense_date, description||null, lorry_id||null, trip_id||null, driver_id||null], (err, result) => {
    if (err) return res.status(500).json({ message: "Error recording expense" });
    res.status(201).json({ message: "Expense recorded", id: result.insertId });
  });
};

const remove = (req, res) => {
  db.query("DELETE FROM expenses WHERE id=?", [req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Error deleting expense" });
    res.json({ message: "Expense deleted" });
  });
};

const getSummary = (req, res) => {
  const sql = `
    SELECT category, SUM(amount) AS total, COUNT(*) AS count
    FROM expenses WHERE MONTH(expense_date)=MONTH(CURDATE()) AND YEAR(expense_date)=YEAR(CURDATE())
    GROUP BY category ORDER BY total DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ message: "Error" });
    res.json(results);
  });
};

module.exports = { getAll, create, remove, getSummary };
