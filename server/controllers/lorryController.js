const db = require("../db");

const getAll = (req, res) => {
  const { search = "", status = "", page = 1, limit = 10 } = req.query;
  const offset = (parseInt(page) - 1) * parseInt(limit);
  let where = "WHERE 1=1";
  const params = [];

  if (search) {
    where += " AND (vehicle_no LIKE ? OR model LIKE ? OR make LIKE ?)";
    params.push(`%${search}%`, `%${search}%`, `%${search}%`);
  }
  if (status) { where += " AND status = ?"; params.push(status); }

  const countSql = `SELECT COUNT(*) AS total FROM lorries ${where}`;
  db.query(countSql, params, (err, countResult) => {
    if (err) return res.status(500).json({ message: "Error counting lorries" });
    const total = countResult[0].total;
    const sql = `SELECT * FROM lorries ${where} ORDER BY created_at DESC LIMIT ? OFFSET ?`;
    db.query(sql, [...params, parseInt(limit), offset], (err2, results) => {
      if (err2) return res.status(500).json({ message: "Error fetching lorries" });
      res.json({ data: results, total, page: parseInt(page), limit: parseInt(limit) });
    });
  });
};

const getOne = (req, res) => {
  db.query("SELECT * FROM lorries WHERE id = ?", [req.params.id], (err, results) => {
    if (err) return res.status(500).json({ message: "Error" });
    if (results.length === 0) return res.status(404).json({ message: "Lorry not found" });
    res.json(results[0]);
  });
};

const create = (req, res) => {
  const { vehicle_no, model, make, year, capacity, fuel_type, insurance_policy_no, insurance_expiry, fitness_expiry, pollution_expiry, rc_number, status } = req.body;
  if (!vehicle_no || !model || !capacity) return res.status(400).json({ message: "Vehicle no, model, and capacity are required" });

  const sql = `INSERT INTO lorries (vehicle_no,model,make,year,capacity,fuel_type,insurance_policy_no,insurance_expiry,fitness_expiry,pollution_expiry,rc_number,status)
               VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`;
  db.query(sql, [vehicle_no, model, make||null, year||null, capacity, fuel_type||"diesel",
    insurance_policy_no||null, insurance_expiry||null, fitness_expiry||null, pollution_expiry||null,
    rc_number||null, status||"available"], (err, result) => {
    if (err) {
      if (err.code === "ER_DUP_ENTRY") return res.status(400).json({ message: "Vehicle number already exists" });
      return res.status(500).json({ message: "Error creating lorry" });
    }
    res.status(201).json({ message: "Lorry added successfully", id: result.insertId });
  });
};

const update = (req, res) => {
  const { vehicle_no, model, make, year, capacity, fuel_type, insurance_policy_no, insurance_expiry, fitness_expiry, pollution_expiry, rc_number, status } = req.body;
  const sql = `UPDATE lorries SET vehicle_no=?,model=?,make=?,year=?,capacity=?,fuel_type=?,insurance_policy_no=?,
               insurance_expiry=?,fitness_expiry=?,pollution_expiry=?,rc_number=?,status=? WHERE id=?`;
  db.query(sql, [vehicle_no, model, make||null, year||null, capacity, fuel_type||"diesel",
    insurance_policy_no||null, insurance_expiry||null, fitness_expiry||null, pollution_expiry||null,
    rc_number||null, status, req.params.id], (err) => {
    if (err) return res.status(500).json({ message: "Error updating lorry" });
    res.json({ message: "Lorry updated successfully" });
  });
};

const remove = (req, res) => {
  db.query("DELETE FROM lorries WHERE id = ?", [req.params.id], (err, result) => {
    if (err) return res.status(500).json({ message: "Error deleting lorry" });
    if (result.affectedRows === 0) return res.status(404).json({ message: "Lorry not found" });
    res.json({ message: "Lorry deleted successfully" });
  });
};

const getCount = (req, res) => {
  db.query("SELECT COUNT(*) AS total FROM lorries", (err, results) => {
    if (err) return res.status(500).json({ message: "Error" });
    res.json(results[0]);
  });
};

module.exports = { getAll, getOne, create, update, remove, getCount };
