// Backend/config/initDB.js
import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();

export const initDB = async () => {
  try {
    // Create temporary connection (no database selected yet)
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
    });

    // Create database if not exists
    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\`;`);

    // Select the database
    await connection.query(`USE \`${process.env.DB_NAME}\`;`);

    // Create users table if not exists
    await connection.query(`
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        username VARCHAR(100) NOT NULL,
        email VARCHAR(100) NOT NULL UNIQUE,
        password VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    console.log("✅ Database and users table initialized");
    await connection.end();
  } catch (err) {
    console.error("❌ Error initializing database:", err);
    process.exit(1);
  }
};
