// Creates (or resets) the constant sample admin account.
// Run with: npm run seed:admin
//
// This hashes the password using the exact same bcryptjs library the
// login route verifies against, so it will always work — unlike trying
// to hand-write a password hash directly in SQL.
require("dotenv").config();
const bcrypt = require("bcryptjs");
const { pool } = require("../config/db");

const ADMIN_NAME = "System Admin";
const ADMIN_EMAIL = "admin@sems.com";
const ADMIN_PASSWORD = "Admin@123";

async function run() {
  try {
    const hashed = await bcrypt.hash(ADMIN_PASSWORD, 10);
    const [existing] = await pool.query("SELECT user_id FROM users WHERE email = ?", [ADMIN_EMAIL]);

    if (existing.length) {
      await pool.query(
        "UPDATE users SET name = ?, password = ?, role = 'admin', status = 'active' WHERE email = ?",
        [ADMIN_NAME, hashed, ADMIN_EMAIL]
      );
      console.log("✅ Existing admin account updated.");
    } else {
      await pool.query(
        "INSERT INTO users (name, email, password, role, status) VALUES (?, ?, ?, 'admin', 'active')",
        [ADMIN_NAME, ADMIN_EMAIL, hashed]
      );
      console.log("✅ Admin account created.");
    }

    console.log("--------------------------------------------------");
    console.log("   Email:    " + ADMIN_EMAIL);
    console.log("   Password: " + ADMIN_PASSWORD);
    console.log("--------------------------------------------------");
    process.exit(0);
  } catch (err) {
    console.error("❌ Failed to seed admin:", err.message);
    process.exit(1);
  }
}

run();
