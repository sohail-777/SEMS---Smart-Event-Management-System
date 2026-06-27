// Auto-generates seat rows for a newly created event.
// 10 seats per row: A1-A10, B1-B10, ... matching the spec's "Automatic Seat Generation"
const { pool } = require("../config/db");

async function generateSeatsForEvent(eventId, totalSeats) {
  const rows = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const perRow = 10;
  const seatValues = [];

  let seatCount = 0;
  let rowIndex = 0;
  while (seatCount < totalSeats) {
    const rowLetter = rows[rowIndex % rows.length];
    for (let col = 1; col <= perRow && seatCount < totalSeats; col++) {
      seatValues.push([eventId, `${rowLetter}${col}`, "Available"]);
      seatCount++;
    }
    rowIndex++;
  }

  const sql = "INSERT INTO seats (event_id, seat_number, status) VALUES ?";
  await pool.query(sql, [seatValues]);
}

module.exports = { generateSeatsForEvent };
