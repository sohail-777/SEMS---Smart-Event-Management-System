const { pool } = require("../config/db");

// GET /api/seats/event/:eventId  -> seat map for an event
exports.getSeatsByEvent = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM seats WHERE event_id = ? ORDER BY seat_number ASC",
      [req.params.eventId]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch seats", error: err.message });
  }
};

// PUT /api/seats/:seatId  (admin override, e.g. manually mark a seat unavailable)
exports.updateSeat = async (req, res) => {
  try {
    const { status } = req.body;
    if (!["Available", "Booked"].includes(status)) {
      return res.status(400).json({ message: "Status must be Available or Booked" });
    }
    await pool.query("UPDATE seats SET status = ? WHERE seat_id = ?", [status, req.params.seatId]);
    res.json({ message: "Seat updated" });
  } catch (err) {
    res.status(500).json({ message: "Failed to update seat", error: err.message });
  }
};
