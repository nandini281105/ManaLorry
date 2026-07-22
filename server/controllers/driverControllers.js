const db = require("../db");

// Add Driver
const addDriver = (req, res) => {
  const { full_name, phone, license_number, address } = req.body;

  const sql = `
    INSERT INTO drivers
    (full_name, phone, license_number, address)
    VALUES (?, ?, ?, ?)
  `;

  db.query(sql, [full_name, phone, license_number, address], (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        message: "Database Error",
      });
    }

    res.json({
      message: "Driver Added Successfully",
    });
  });
};

// Get All Drivers
const getDrivers = (req, res) => {
  const sql = "SELECT * FROM drivers ORDER BY id DESC";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        message: "Error fetching drivers",
      });
    }

    res.json(result);
  });
};

// Get Driver Count
const getDriverCount = (req, res) => {
  const sql = "SELECT COUNT(*) AS total FROM drivers";

  db.query(sql, (err, result) => {
    if (err) {
      console.log(err);
      return res.status(500).json({
        message: "Error fetching driver count",
      });
    }

    res.json(result[0]);
  });
};

// Update Driver
const updateDriver = (req, res) => {
  const { id } = req.params;
  const { full_name, phone, license_number, address } = req.body;

  const sql = `
    UPDATE drivers
    SET full_name = ?, phone = ?, license_number = ?, address = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [full_name, phone, license_number, address, id],
    (err, result) => {
      if (err) {
        console.log(err);
        return res.status(500).json({
          message: "Error updating driver",
        });
      }

      res.json({
        message: "Driver updated successfully",
      });
    }
  );
};

module.exports = {
  addDriver,
  getDrivers,
  getDriverCount,
  updateDriver,
};