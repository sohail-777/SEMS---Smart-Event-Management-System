import { useEffect, useState } from "react";
import api from "../../services/api";
import EventCard from "../../components/EventCard";

export default function BrowseEvents() {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);

  function load() {
    setLoading(true);
    api.get("/events", { params: { search, category } })
      .then((res) => setEvents(res.data))
      .finally(() => setLoading(false));
  }

  useEffect(() => { load(); }, []); // eslint-disable-line

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">EVENTS</p>
        <h1 className="font-display text-3xl">Browse events</h1>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); load(); }} className="flex gap-3 flex-wrap">
        <input className="input-field max-w-xs" placeholder="Search by name"
          value={search} onChange={(e) => setSearch(e.target.value)} />
        <input className="input-field max-w-xs" placeholder="Category"
          value={category} onChange={(e) => setCategory(e.target.value)} />
        <button className="btn-primary">Filter</button>
      </form>

      {loading ? (
        <p className="text-white/50">Loading events…</p>
      ) : events.length === 0 ? (
        <p className="text-white/50">No events found. Try a different search.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-5">
          {events.map((e) => <EventCard key={e.event_id} event={e} />)}
        </div>
      )}
    </div>
  );
}
