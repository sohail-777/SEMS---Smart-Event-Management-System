const { pool } = require("../config/db");
const { generateSeatsForEvent } = require("../utils/generateSeats");

// GET /api/events  (supports ?search=&category=&date=&type=free|paid)
exports.getEvents = async (req, res) => {
  try {
    const { search, category, date } = req.query;
    let sql = "SELECT * FROM events WHERE 1=1";
    const params = [];

    if (search) {
      sql += " AND title LIKE ?";
      params.push(`%${search}%`);
    }
    if (category) {
      sql += " AND category = ?";
      params.push(category);
    }
    if (date) {
      sql += " AND event_date = ?";
      params.push(date);
    }
    sql += " ORDER BY event_date ASC";

    const [rows] = await pool.query(sql, params);
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch events", error: err.message });
  }
};

exports.getEventById = async (req, res) => {
  try {
    const [rows] = await pool.query("SELECT * FROM events WHERE event_id = ?", [req.params.id]);
    if (!rows[0]) return res.status(404).json({ message: "Event not found" });
    res.json(rows[0]);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch event", error: err.message });
  }
};

// POST /api/events  (admin only)
exports.createEvent = async (req, res) => {
  try {
    const {
      title, description, category, venue, event_date,
      start_time, end_time, registration_deadline,
      total_seats, banner_image, rules,
    } = req.body;

    if (!title || !event_date || !total_seats) {
      return res.status(400).json({ message: "Title, date and total_seats are required" });
    }

    const [result] = await pool.query(
      `INSERT INTO events
       (title, description, category, venue, event_date, start_time, end_time,
        registration_deadline, banner_image, total_seats, available_seats, status, created_by)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'upcoming', ?)`,
      [title, description, category, venue, event_date, start_time, end_time,
       registration_deadline, banner_image || null, total_seats, total_seats, req.user.id]
    );

    const eventId = result.insertId;
    await generateSeatsForEvent(eventId, total_seats); // auto seat generation per spec

    res.status(201).json({ message: "Event created", eventId });
  } catch (err) {
    res.status(500).json({ message: "Failed to create event", error: err.message });
  }
};

// PUT /api/events/:id  (admin only)
exports.updateEvent = async (req, res) => {
  try {
    const fields = ["title", "description", "category", "venue", "event_date",
      "start_time", "end_time", "registration_deadline", "banner_image", "status"];
    const updates = [];
    const params = [];

    fields.forEach((f) => {
      if (req.body[f] !== undefined) {
        updates.push(`${f} = ?`);
        params.push(req.body[f]);
      }
    });
    if (!updates.length) return res.status(400).json({ message: "No fields to update" });

    params.push(req.params.id);
    await pool.query(`UPDATE events SET ${updates.join(", ")} WHERE event_id = ?`, params);
    res.json({ message: "Event updated" });
  } catch (err) {
    res.status(500).json({ message: "Failed to update event", error: err.message });
  }
};

// DELETE /api/events/:id  (admin only)
exports.deleteEvent = async (req, res) => {
  try {
    await pool.query("DELETE FROM events WHERE event_id = ?", [req.params.id]);
    res.json({ message: "Event deleted" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete event", error: err.message });
  }
};
