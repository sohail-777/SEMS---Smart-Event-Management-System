const bcrypt = require("bcryptjs");
const { pool } = require("../config/db");

// GET /api/users (admin) ?search=
exports.getUsers = async (req, res) => {
  try {
    const { search } = req.query;
    let sql = "SELECT user_id, name, email, phone, role, status, created_at FROM users WHERE role = 'user'";
    const params = [];
    if (search) {
      sql += " AND (name LIKE ? OR email LIKE ?)";
      params.push(`%${search}%`, `%${search}%`);
    }
    sql += " ORDER BY created_at DESC";
    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch users", error: err.message });
  }
};

// PUT /api/users/:id/status  { status: 'active' | 'disabled' }
exports.updateUserStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!["active", "disabled"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }
    await pool.query("UPDATE users SET status = ? WHERE user_id = ?", [status, req.params.id]);
    res.json({ message: "User status updated" });
  } catch (err) {
    res.status(500).json({ message: "Failed to update user", error: err.message });
  }
};

// GET /api/users/:id/registrations (admin)
exports.getUserRegistrations = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT b.booking_id, e.title AS event_title, s.seat_number, b.booking_status, b.attendance_status
       FROM bookings b
       JOIN events e ON b.event_id = e.event_id
       JOIN seats s ON b.seat_id = s.seat_id
       WHERE b.user_id = ?`,
      [req.params.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch registrations", error: err.message });
  }
};

// PUT /api/users/profile  (self-service profile edit)
exports.updateProfile = async (req, res) => {
  try {
    const { name, phone, password } = req.body;
    const updates = [];
    const params = [];
    if (name) { updates.push("name = ?"); params.push(name); }
    if (phone) { updates.push("phone = ?"); params.push(phone); }
    if (password) {
      const hashed = await bcrypt.hash(password, 10);
      updates.push("password = ?"); params.push(hashed);
    }
    if (!updates.length) return res.status(400).json({ message: "Nothing to update" });
    params.push(req.user.id);
    await pool.query(`UPDATE users SET ${updates.join(", ")} WHERE user_id = ?`, params);
    res.json({ message: "Profile updated" });
  } catch (err) {
    res.status(500).json({ message: "Failed to update profile", error: err.message });
  }
};
