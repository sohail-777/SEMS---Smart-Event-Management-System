const { pool } = require("../config/db");

// POST /api/bookings  { eventId, seatId }
// Uses a transaction so two users can never double-book the same seat.
exports.createBooking = async (req, res) => {
  const { eventId, seatId } = req.body;
  const userId = req.user.id;
  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();

    const [seatRows] = await conn.query(
      "SELECT * FROM seats WHERE seat_id = ? AND event_id = ? FOR UPDATE",
      [seatId, eventId]
    );
    const seat = seatRows[0];
    if (!seat) throw { status: 404, message: "Seat not found" };
    if (seat.status === "Booked") throw { status: 409, message: "Seat already booked" };

    await conn.query("UPDATE seats SET status = 'Booked' WHERE seat_id = ?", [seatId]);

    const [bookingResult] = await conn.query(
      `INSERT INTO bookings (user_id, event_id, seat_id, booking_status, attendance_status)
       VALUES (?, ?, ?, 'Booked', 'Pending')`,
      [userId, eventId, seatId]
    );

    await conn.query(
      "UPDATE events SET available_seats = available_seats - 1 WHERE event_id = ?",
      [eventId]
    );

    await conn.query(
      "INSERT INTO notifications (user_id, message) VALUES (?, ?)",
      [userId, "Registration Successful — your seat has been booked."]
    );

    await conn.commit();
    res.status(201).json({ message: "Booking successful", bookingId: bookingResult.insertId });
  } catch (err) {
    await conn.rollback();
    res.status(err.status || 500).json({ message: err.message || "Booking failed" });
  } finally {
    conn.release();
  }
};

// GET /api/bookings/user -> all bookings for logged-in user (joined with event + seat)
exports.getUserBookings = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT b.booking_id, b.booking_status, b.attendance_status, b.booking_date,
              e.event_id, e.title AS event_title, e.event_date, e.venue,
              s.seat_number
       FROM bookings b
       JOIN events e ON b.event_id = e.event_id
       JOIN seats s ON b.seat_id = s.seat_id
       WHERE b.user_id = ?
       ORDER BY b.booking_date DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch bookings", error: err.message });
  }
};

// GET /api/bookings/event/:eventId -> admin: all registrations for an event
exports.getBookingsByEvent = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT b.booking_id, b.booking_status, b.attendance_status,
              u.user_id, u.name AS student_name, s.seat_number
       FROM bookings b
       JOIN users u ON b.user_id = u.user_id
       JOIN seats s ON b.seat_id = s.seat_id
       WHERE b.event_id = ?
       ORDER BY b.booking_id ASC`,
      [req.params.eventId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch registrations", error: err.message });
  }
};

// DELETE /api/bookings/:id -> cancel booking, free the seat
exports.cancelBooking = async (req, res) => {
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    const [rows] = await conn.query("SELECT * FROM bookings WHERE booking_id = ?", [req.params.id]);
    const booking = rows[0];
    if (!booking) throw { status: 404, message: "Booking not found" };
    if (booking.user_id !== req.user.id && req.user.role !== "admin") {
      throw { status: 403, message: "Not allowed" };
    }

    await conn.query("UPDATE bookings SET booking_status = 'Cancelled' WHERE booking_id = ?", [req.params.id]);
    await conn.query("UPDATE seats SET status = 'Available' WHERE seat_id = ?", [booking.seat_id]);
    await conn.query("UPDATE events SET available_seats = available_seats + 1 WHERE event_id = ?", [booking.event_id]);

    await conn.commit();
    res.json({ message: "Booking cancelled" });
  } catch (err) {
    await conn.rollback();
    res.status(err.status || 500).json({ message: err.message || "Cancellation failed" });
  } finally {
    conn.release();
  }
};
