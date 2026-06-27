import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    api.get("/bookings/user").then((res) => setBookings(res.data)).catch(() => {});
  }, []);

  const today = new Date().toISOString().slice(0, 10);
  const upcoming = bookings.filter((b) => b.event_date >= today && b.booking_status === "Booked");
  const past = bookings.filter((b) => b.event_date < today);

  const cards = [
    ["Upcoming Events", upcoming.length],
    ["My Registered Events", bookings.filter((b) => b.booking_status === "Booked").length],
    ["Past Events", past.length],
  ];

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">DASHBOARD</p>
        <h1 className="font-display text-3xl">Welcome back, {user?.name?.split(" ")[0]}</h1>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {cards.map(([label, value]) => (
          <div key={label} className="glass p-5">
            <p className="text-3xl font-display text-cyan-glow">{value}</p>
            <p className="text-sm text-white/60 mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-4 flex-wrap">
        <Link to="/events" className="btn-primary">Browse Events</Link>
        <Link to="/my-bookings" className="btn-ghost">My Bookings</Link>
        <Link to="/notifications" className="btn-ghost">Notifications</Link>
        <Link to="/profile" className="btn-ghost">Profile</Link>
      </div>

      <div className="glass p-5">
        <h2 className="font-display text-lg mb-4">Upcoming registrations</h2>
        {upcoming.length === 0 && <p className="text-white/50 text-sm">Nothing booked yet — go explore events.</p>}
        <div className="space-y-3">
          {upcoming.map((b) => (
            <div key={b.booking_id} className="flex justify-between text-sm border-b border-white/5 pb-2">
              <span>{b.event_title}</span>
              <span className="font-mono text-white/50">{b.event_date} · Seat {b.seat_number}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
