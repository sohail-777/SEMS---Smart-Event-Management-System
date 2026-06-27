import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

export default function EventDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [event, setEvent] = useState(null);

  useEffect(() => {
    api.get(`/events/${id}`).then((res) => setEvent(res.data));
  }, [id]);

  if (!event) return <p className="text-white/50">Loading event…</p>;

  return (
    <div className="max-w-3xl mx-auto glass p-8 space-y-5">
      <p className="eyebrow">{event.category || "EVENT"}</p>
      <h1 className="font-display text-3xl">{event.title}</h1>
      <p className="text-white/70">{event.description}</p>

      <div className="grid sm:grid-cols-2 gap-4 text-sm font-mono text-white/60">
        <p>📅 Date: {event.event_date}</p>
        <p>⏰ Time: {event.start_time} – {event.end_time}</p>
        <p>📍 Venue: {event.venue}</p>
        <p>🎟 Seats: {event.available_seats}/{event.total_seats} available</p>
        <p>🛑 Registration deadline: {event.registration_deadline}</p>
        <p>📌 Status: {event.status}</p>
      </div>

      <button
        className="btn-primary"
        disabled={event.available_seats <= 0}
        onClick={() => (user ? navigate(`/events/${id}/seats`) : navigate("/login"))}
      >
        {event.available_seats <= 0 ? "Sold Out" : "Book Seat"}
      </button>
      <div>
        <Link to="/events" className="text-cyan-glow text-sm">← Back to events</Link>
      </div>
    </div>
  );
}
