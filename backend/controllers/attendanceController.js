const { pool } = require("../config/db");

// GET /api/attendance/event/:id -> registrations list for marking attendance
exports.getAttendanceByEvent = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT b.booking_id, u.name AS student_name, u.email, s.seat_number, b.attendance_status
       FROM bookings b
       JOIN users u ON b.user_id = u.user_id
       JOIN seats s ON b.seat_id = s.seat_id
       WHERE b.event_id = ? AND b.booking_status = 'Booked'
       ORDER BY u.name ASC`,
      [req.params.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch attendance", error: err.message });
  }
};

// PUT /api/attendance/:bookingId  { status: 'Present' | 'Absent' }
exports.markAttendance = async (req, res) => {
  try {
    const { status } = req.body;
    if (!["Present", "Absent"].includes(status)) {
      return res.status(400).json({ message: "Status must be Present or Absent" });
    }
    await pool.query("UPDATE bookings SET attendance_status = ? WHERE booking_id = ?", [status, req.params.bookingId]);

    await pool.query(
      "INSERT INTO admin_logs (admin_id, action, booking_id) VALUES (?, ?, ?)",
      [req.user.id, `Marked attendance ${status}`, req.params.bookingId]
    );

    res.json({ message: "Attendance updated" });
  } catch (err) {
    res.status(500).json({ message: "Failed to update attendance", error: err.message });
  }
};
