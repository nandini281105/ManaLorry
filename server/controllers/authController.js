const db = require("../db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const JWT_SECRET = process.env.JWT_SECRET || "manalorry_jwt_super_secret_2026";

// POST /api/auth/login
const login = (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ message: "Username and password are required" });
  }

  const sql = `
    SELECT u.*, r.name AS role_name
    FROM users u JOIN roles r ON u.role_id = r.id
    WHERE u.username = ? AND u.status = 'active'
  `;

  db.query(sql, [username], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error", error: err.message });
    if (results.length === 0) return res.status(401).json({ message: "Invalid username or password" });

    const user = results[0];
    bcrypt.compare(password, user.password, (bErr, isMatch) => {
      if (bErr) return res.status(500).json({ message: "Authentication error" });
      if (!isMatch) return res.status(401).json({ message: "Invalid username or password" });

      // Get permissions
      const permSql = `
        SELECT p.name FROM permissions p
        JOIN role_permissions rp ON p.id = rp.permission_id
        WHERE rp.role_id = ?
      `;
      db.query(permSql, [user.role_id], (pErr, perms) => {
        if (pErr) return res.status(500).json({ message: "Error fetching permissions" });

        const permissions = perms.map((p) => p.name);
        const payload = {
          id: user.id,
          username: user.username,
          full_name: user.full_name,
          email: user.email,
          phone: user.phone,
          role: user.role_name,
          role_id: user.role_id,
          permissions,
        };

        const token = jwt.sign(payload, JWT_SECRET, { expiresIn: "24h" });

        res.json({
          success: true,
          message: "Login successful",
          token,
          user: { ...payload, token },
        });
      });
    });
  });
};

// GET /api/auth/profile
const getProfile = (req, res) => {
  const sql = `
    SELECT u.id, u.username, u.full_name, u.email, u.phone, u.status, u.created_at, r.name AS role
    FROM users u JOIN roles r ON u.role_id = r.id WHERE u.id = ?
  `;
  db.query(sql, [req.user.id], (err, results) => {
    if (err) return res.status(500).json({ message: "Error fetching profile" });
    if (results.length === 0) return res.status(404).json({ message: "User not found" });
    res.json(results[0]);
  });
};

// POST /api/auth/change-password
const changePassword = (req, res) => {
  const { currentPassword, newPassword } = req.body;
  if (!currentPassword || !newPassword) {
    return res.status(400).json({ message: "Both passwords are required" });
  }
  if (newPassword.length < 6) {
    return res.status(400).json({ message: "New password must be at least 6 characters" });
  }

  db.query("SELECT password FROM users WHERE id = ?", [req.user.id], (err, results) => {
    if (err) return res.status(500).json({ message: "Database error" });
    if (results.length === 0) return res.status(404).json({ message: "User not found" });

    bcrypt.compare(currentPassword, results[0].password, (bErr, isMatch) => {
      if (bErr) return res.status(500).json({ message: "Error verifying password" });
      if (!isMatch) return res.status(400).json({ message: "Current password is incorrect" });

      bcrypt.hash(newPassword, 10, (hErr, hash) => {
        if (hErr) return res.status(500).json({ message: "Error hashing password" });
        db.query("UPDATE users SET password = ? WHERE id = ?", [hash, req.user.id], (uErr) => {
          if (uErr) return res.status(500).json({ message: "Error updating password" });
          res.json({ message: "Password changed successfully" });
        });
      });
    });
  });
};

module.exports = { login, getProfile, changePassword };
