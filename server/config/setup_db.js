const fs = require("fs");
const path = require("path");
const mysql = require("mysql2");

// Load db config or use defaults matching server/db.js
const config = {
  host: "localhost",
  user: "root",
  password: "Nandu*123",
};

console.log("Connecting to MySQL...");
const connection = mysql.createConnection(config);

connection.connect((err) => {
  if (err) {
    console.error("❌ Failed to connect to MySQL server:", err.message);
    process.exit(1);
  }
  console.log("✅ Connected to MySQL server.");

  // Create database
  connection.query("CREATE DATABASE IF NOT EXISTS manalorry", (err) => {
    if (err) {
      console.error("❌ Failed to create database:", err.message);
      connection.end();
      process.exit(1);
    }
    console.log("✅ Database 'manalorry' verified/created.");
    connection.end();

    // Reconnect with database and multipleStatements: true
    const dbConnection = mysql.createConnection({
      ...config,
      database: "manalorry",
      multipleStatements: true,
    });

    dbConnection.connect((err) => {
      if (err) {
        console.error("❌ Failed to connect to 'manalorry' database:", err.message);
        process.exit(1);
      }

      const schemaPath = path.join(__dirname, "schema.sql");
      console.log(`Reading schema from ${schemaPath}...`);
      const schemaSql = fs.readFileSync(schemaPath, "utf8");

      console.log("Executing schema SQL queries (this might take a few seconds)...");
      dbConnection.query(schemaSql, (err, results) => {
        if (err) {
          console.error("❌ Error executing schema queries:", err.message);
          dbConnection.end();
          process.exit(1);
        }

        console.log("✅ Database schema initialized and seeded successfully!");
        dbConnection.end();
      });
    });
  });
});
