import { Link } from "react-router-dom";

export default function EventCard({ event }) {
  return (
    <div className="glass p-5 flex flex-col gap-3 hover:shadow-glow transition-shadow">
      <div className="flex items-center justify-between">
        <span className="eyebrow">{event.category || "EVENT"}</span>
        <span className="text-xs font-mono text-white/50">
          {event.available_seats}/{event.total_seats} seats left
        </span>
      </div>
      <h3 className="font-display text-lg text-white">{event.title}</h3>
      <p className="text-sm text-white/60 line-clamp-2">{event.description}</p>
      <div className="text-xs text-white/50 font-mono flex flex-wrap gap-3">
        <span>📅 {event.event_date}</span>
        {event.start_time && <span>⏰ {event.start_time}</span>}
        {event.venue && <span>📍 {event.venue}</span>}
      </div>
      <Link
        to={`/events/${event.event_id}`}
        className="btn-primary text-center text-sm mt-2"
      >
        View Details
      </Link>
    </div>
  );
}
