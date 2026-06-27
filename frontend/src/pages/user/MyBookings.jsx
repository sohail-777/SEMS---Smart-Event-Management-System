import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [tab, setTab] = useState("active");

  function load() {
    api.get("/bookings/user").then((res) => setBookings(res.data));
  }
  useEffect(() => { load(); }, []);

  async function cancel(id) {
    if (!confirm("Cancel this booking?")) return;
    await api.delete(`/bookings/${id}`);
    load();
  }

  const today = new Date().toISOString().slice(0, 10);
  const active = bookings.filter((b) => b.booking_status === "Booked" && b.event_date >= today);
  const completed = bookings.filter((b) => b.booking_status === "Booked" && b.event_date < today);
  const cancelled = bookings.filter((b) => b.booking_status === "Cancelled");
  const list = tab === "active" ? active : tab === "completed" ? completed : cancelled;

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">MY BOOKINGS</p>
        <h1 className="font-display text-3xl">Your registrations</h1>
      </div>

      <div className="flex gap-2">
        {["active", "completed", "cancelled"].map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`px-4 py-1.5 rounded-full text-sm capitalize ${tab === t ? "bg-cyan-glow text-void" : "btn-ghost"}`}>
            {t}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {list.length === 0 && <p className="text-white/50">Nothing here yet.</p>}
        {list.map((b) => (
          <div key={b.booking_id} className="glass p-5 space-y-2">
            <h3 className="font-display">{b.event_title}</h3>
            <p className="text-xs font-mono text-white/50">
              Seat {b.seat_number} · {b.event_date} · {b.venue}
            </p>
            <p className="text-xs text-white/60">Attendance: {b.attendance_status}</p>
            <div className="flex gap-3 pt-2">
              {tab === "active" && (
                <button onClick={() => cancel(b.booking_id)} className="btn-ghost text-xs">Cancel Booking</button>
              )}
              {tab === "completed" && (
                <Link to={`/feedback/${b.booking_id}/${b.event_id}`} className="btn-primary text-xs">Give Feedback</Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
