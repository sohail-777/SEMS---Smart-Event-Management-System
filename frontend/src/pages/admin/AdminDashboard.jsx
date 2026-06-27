import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api.get("/analytics/dashboard").then((res) => setStats(res.data));
  }, []);

  const cards = stats ? [
    ["Upcoming Events", stats.upcoming],
    ["Total Registrations", stats.totalRegistrations],
    ["Today's Events", stats.todaysEvents],
    ["Completed Events", stats.completedEvents],
    ["Active Users", stats.activeUsers],
  ] : [];

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">ADMIN CONSOLE</p>
        <h1 className="font-display text-3xl">Mission control</h1>
      </div>

      <div className="grid sm:grid-cols-5 gap-4">
        {cards.map(([label, value]) => (
          <div key={label} className="glass p-5">
            <p className="text-3xl font-display text-cyan-glow">{value}</p>
            <p className="text-sm text-white/60 mt-1">{label}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-4 flex-wrap">
        <Link to="/admin/events/new" className="btn-primary">+ Create Event</Link>
        <Link to="/admin/events" className="btn-ghost">Event Management</Link>
        <Link to="/admin/users" className="btn-ghost">User Management</Link>
        <Link to="/admin/feedback" className="btn-ghost">Feedback</Link>
        <Link to="/admin/analytics" className="btn-ghost">Analytics</Link>
      </div>
    </div>
  );
}
