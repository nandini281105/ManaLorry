const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "Nandu*123",
  database: "manalorry",
});

console.log("Starting Auth Verification Test...");

db.connect((err) => {
  if (err) {
    console.error("❌ Test Fail: DB Connection failed:", err.message);
    process.exit(1);
  }
  console.log("✅ DB Connected successfully.");

  // Fetch admin user
  db.query("SELECT * FROM users WHERE username = 'admin'", (err, results) => {
    if (err) {
      console.error("❌ Test Fail: Error querying users table:", err.message);
      db.end();
      process.exit(1);
    }

    if (results.length === 0) {
      console.error("❌ Test Fail: Seeded admin user not found in database.");
      db.end();
      process.exit(1);
    }

    const admin = results[0];
    console.log("✅ Admin user record retrieved:", {
      id: admin.id,
      username: admin.username,
      full_name: admin.full_name,
      role_id: admin.role_id,
    });

    // Test password comparison
    const rawPassword = "admin123";
    bcrypt.compare(rawPassword, admin.password, (bcryptErr, isMatch) => {
      if (bcryptErr) {
        console.error("❌ Test Fail: Bcrypt error:", bcryptErr.message);
        db.end();
        process.exit(1);
      }

      if (!isMatch) {
        console.error("❌ Test Fail: Hashed password does not match 'admin123'.");
        db.end();
        process.exit(1);
      }

      console.log("✅ Bcrypt password check passed.");

      // Test JWT creation
      const secret = "mana_lorry_super_secure_secret_key_123";
      const payload = {
        id: admin.id,
        username: admin.username,
        role: "admin",
        permissions: ["manage_drivers", "manage_lorries"],
      };

      try {
        const token = jwt.sign(payload, secret, { expiresIn: "1h" });
        console.log("✅ JWT Signed successfully. Token prefix:", token.substring(0, 30) + "...");

        // Test JWT verification
        const decoded = jwt.verify(token, secret);
        console.log("✅ JWT Verified successfully. Decoded payload:", decoded);

        console.log("\n⭐️ ALL AUTH MODULE INTEGRITY TESTS PASSED SUCCESSFULLY! ⭐️");
        db.end();
        process.exit(0);
      } catch (tokenErr) {
        console.error("❌ Test Fail: Token operations failed:", tokenErr.message);
        db.end();
        process.exit(1);
      }
    });
  });
});
