import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

export default function EventManagement() {
  const [events, setEvents] = useState([]);

  function load() {
    api.get("/events").then((res) => setEvents(res.data));
  }
  useEffect(() => { load(); }, []);

  async function remove(id) {
    if (!confirm("Delete this event? This cannot be undone.")) return;
    await api.delete(`/events/${id}`);
    load();
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <p className="eyebrow">EVENT MANAGEMENT</p>
          <h1 className="font-display text-3xl">All events</h1>
        </div>
        <Link to="/admin/events/new" className="btn-primary">+ Create Event</Link>
      </div>

      <div className="glass overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-white/40 text-xs uppercase font-mono">
            <tr className="border-b border-white/10">
              <th className="p-3 text-left">Event</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Seats</th>
              <th className="p-3 text-left">Registered</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {events.map((e) => (
              <tr key={e.event_id} className="border-b border-white/5 hover:bg-white/5">
                <td className="p-3">{e.title}</td>
                <td className="p-3 font-mono text-white/60">{e.event_date}</td>
                <td className="p-3 font-mono text-white/60">{e.total_seats}</td>
                <td className="p-3 font-mono text-white/60">{e.total_seats - e.available_seats}</td>
                <td className="p-3 capitalize">{e.status}</td>
                <td className="p-3 space-x-2 whitespace-nowrap text-xs">
                  <Link to={`/events/${e.event_id}`} className="text-cyan-glow">View</Link>
                  <Link to={`/admin/events/${e.event_id}/edit`} className="text-cyan-glow">Edit</Link>
                  <Link to={`/admin/events/${e.event_id}/registrations`} className="text-cyan-glow">Registrations</Link>
                  <Link to={`/admin/events/${e.event_id}/attendance`} className="text-cyan-glow">Attendance</Link>
                  <button onClick={() => remove(e.event_id)} className="text-red-400">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
