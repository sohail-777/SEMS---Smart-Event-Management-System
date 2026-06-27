const { pool } = require("../config/db");

// POST /api/feedback  { bookingId, eventId, rating, comments }
exports.submitFeedback = async (req, res) => {
  try {
    const { bookingId, eventId, rating, comments } = req.body;
    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }
    await pool.query(
      "INSERT INTO feedback (booking_id, event_id, user_id, rating, comments) VALUES (?, ?, ?, ?, ?)",
      [bookingId, eventId, req.user.id, rating, comments || null]
    );
    res.status(201).json({ message: "Feedback submitted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to submit feedback", error: err.message });
  }
};

// GET /api/feedback/event/:id -> admin: feedback for one event
exports.getFeedbackByEvent = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT f.*, u.name AS user_name FROM feedback f
       JOIN users u ON f.user_id = u.user_id
       WHERE f.event_id = ? ORDER BY f.created_at DESC`,
      [req.params.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch feedback", error: err.message });
  }
};

// GET /api/feedback -> admin: all feedback across events, with event title + avg rating
exports.getAllFeedback = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT f.feedback_id, f.rating, f.comments, f.created_at,
              e.title AS event_title, u.name AS user_name
       FROM feedback f
       JOIN events e ON f.event_id = e.event_id
       JOIN users u ON f.user_id = u.user_id
       ORDER BY f.created_at DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch feedback", error: err.message });
  }
};
