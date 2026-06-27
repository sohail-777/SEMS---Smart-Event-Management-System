import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function SeatSelection() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [seats, setSeats] = useState([]);
  const [selected, setSelected] = useState(null);
  const [error, setError] = useState("");
  const [booking, setBooking] = useState(false);

  function load() {
    api.get(`/seats/event/${id}`).then((res) => setSeats(res.data));
  }
  useEffect(() => { load(); }, [id]); // eslint-disable-line

  // group seats by row letter for a visual seat-map grid
  const rows = {};
  seats.forEach((s) => {
    const row = s.seat_number.match(/[A-Z]+/)[0];
    rows[row] = rows[row] || [];
    rows[row].push(s);
  });

  async function confirmBooking() {
    if (!selected) return;
    setBooking(true);
    setError("");
    try {
      const { data } = await api.post("/bookings", { eventId: Number(id), seatId: selected.seat_id });
      navigate("/my-bookings", { state: { bookingId: data.bookingId } });
    } catch (err) {
      setError(err.response?.data?.message || "Booking failed — that seat may have just been taken.");
      load();
      setSelected(null);
    } finally {
      setBooking(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <p className="eyebrow">SEAT SELECTION</p>
        <h1 className="font-display text-2xl">Choose your seat</h1>
      </div>

      <div className="glass p-8">
        <div className="text-center text-xs font-mono text-white/40 mb-6 tracking-widest">— STAGE —</div>
        <div className="space-y-2">
          {Object.keys(rows).sort().map((row) => (
            <div key={row} className="flex items-center gap-2 justify-center">
              <span className="w-5 text-xs text-white/40 font-mono">{row}</span>
              {rows[row]
                .sort((a, b) => a.seat_number.localeCompare(b.seat_number, undefined, { numeric: true }))
                .map((seat) => {
                  const isSelected = selected?.seat_id === seat.seat_id;
                  const isBooked = seat.status === "Booked";
                  return (
                    <button
                      key={seat.seat_id}
                      disabled={isBooked}
                      onClick={() => setSelected(seat)}
                      className={`w-9 h-9 text-[10px] font-mono rounded-md border transition-all
                        ${isBooked ? "bg-white/5 border-white/10 text-white/20 cursor-not-allowed" : ""}
                        ${isSelected ? "bg-cyan-glow text-void border-cyan-glow shadow-glow" : ""}
                        ${!isBooked && !isSelected ? "bg-emerald-500/10 border-emerald-400/40 text-emerald-300 hover:bg-emerald-500/20" : ""}
                      `}
                    >
                      {seat.seat_number}
                    </button>
                  );
                })}
            </div>
          ))}
        </div>

        <div className="flex items-center gap-6 justify-center mt-8 text-xs text-white/50">
          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-emerald-500/30 border border-emerald-400/40" /> Available</span>
          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-cyan-glow" /> Selected</span>
          <span className="flex items-center gap-2"><span className="w-3 h-3 rounded bg-white/10 border border-white/10" /> Booked</span>
        </div>
      </div>

      {error && <p className="text-red-400 text-sm text-center">{error}</p>}

      <div className="text-center">
        <button className="btn-primary" disabled={!selected || booking} onClick={confirmBooking}>
          {booking ? "Booking…" : selected ? `Confirm Seat ${selected.seat_number}` : "Select a seat"}
        </button>
      </div>
    </div>
  );
}
