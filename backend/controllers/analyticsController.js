const { pool } = require("../config/db");

// GET /api/analytics/dashboard -> admin dashboard summary cards
exports.getDashboardSummary = async (req, res) => {
  try {
    const [[{ upcoming }]] = await pool.query(
      "SELECT COUNT(*) AS upcoming FROM events WHERE event_date >= CURDATE()"
    );
    const [[{ totalRegistrations }]] = await pool.query(
      "SELECT COUNT(*) AS totalRegistrations FROM bookings WHERE booking_status = 'Booked'"
    );
    const [[{ todaysEvents }]] = await pool.query(
      "SELECT COUNT(*) AS todaysEvents FROM events WHERE event_date = CURDATE()"
    );
    const [[{ completedEvents }]] = await pool.query(
      "SELECT COUNT(*) AS completedEvents FROM events WHERE event_date < CURDATE()"
    );
    const [[{ activeUsers }]] = await pool.query(
      "SELECT COUNT(*) AS activeUsers FROM users WHERE role='user' AND status='active'"
    );
    res.json({ upcoming, totalRegistrations, todaysEvents, completedEvents, activeUsers });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch dashboard summary", error: err.message });
  }
};

// GET /api/analytics/events -> chart data: popularity, monthly registrations, attendance %, occupancy, category
exports.getEventAnalytics = async (req, res) => {
  try {
    const [popularity] = await pool.query(
      `SELECT e.title, COUNT(b.booking_id) AS registrations
       FROM events e LEFT JOIN bookings b ON e.event_id = b.event_id AND b.booking_status='Booked'
       GROUP BY e.event_id ORDER BY registrations DESC LIMIT 10`
    );

    const [monthly] = await pool.query(
      `SELECT DATE_FORMAT(booking_date, '%Y-%m') AS month, COUNT(*) AS count
       FROM bookings GROUP BY month ORDER BY month ASC`
    );

    const [attendance] = await pool.query(
      `SELECT e.title,
              SUM(b.attendance_status='Present') AS present,
              SUM(b.attendance_status='Absent') AS absent,
              COUNT(b.booking_id) AS total
       FROM events e LEFT JOIN bookings b ON e.event_id = b.event_id
       GROUP BY e.event_id`
    );

    const [occupancy] = await pool.query(
      `SELECT title, total_seats, (total_seats - available_seats) AS booked_seats FROM events`
    );

    const [category] = await pool.query(
      `SELECT category, COUNT(*) AS count FROM events GROUP BY category`
    );

    const [ratings] = await pool.query(
      `SELECT e.title, ROUND(AVG(f.rating),2) AS avg_rating, COUNT(f.feedback_id) AS total_feedback
       FROM events e LEFT JOIN feedback f ON e.event_id = f.event_id
       GROUP BY e.event_id`
    );

    res.json({ popularity, monthly, attendance, occupancy, category, ratings });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch analytics", error: err.message });
  }
};
