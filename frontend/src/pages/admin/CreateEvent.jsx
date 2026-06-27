import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../../services/api";

const empty = {
  title: "", description: "", category: "", venue: "",
  event_date: "", start_time: "", end_time: "",
  registration_deadline: "", total_seats: "", banner_image: "", rules: "",
};

export default function CreateEvent() {
  const { id } = useParams(); // present when editing
  const navigate = useNavigate();
  const [form, setForm] = useState(empty);
  const [error, setError] = useState("");

  useEffect(() => {
    if (id) api.get(`/events/${id}`).then((res) => setForm({ ...empty, ...res.data }));
  }, [id]);

  function update(field) {
    return (e) => setForm({ ...form, [field]: e.target.value });
  }

  async function submit(e) {
    e.preventDefault();
    setError("");
    try {
      if (id) {
        await api.put(`/events/${id}`, form);
      } else {
        await api.post("/events", form);
      }
      navigate("/admin/events");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save event");
    }
  }

  return (
    <div className="max-w-2xl mx-auto glass p-8 space-y-5">
      <p className="eyebrow">{id ? "EDIT EVENT" : "CREATE EVENT"}</p>
      <h1 className="font-display text-2xl">{id ? "Update event" : "New event"}</h1>
      {error && <p className="text-red-400 text-sm">{error}</p>}
      <form onSubmit={submit} className="grid sm:grid-cols-2 gap-4">
        <input className="input-field sm:col-span-2" placeholder="Event Name" required value={form.title} onChange={update("title")} />
        <textarea className="input-field sm:col-span-2" placeholder="Description" rows={3} value={form.description} onChange={update("description")} />
        <input className="input-field" placeholder="Category" value={form.category} onChange={update("category")} />
        <input className="input-field" placeholder="Venue" value={form.venue} onChange={update("venue")} />
        <div>
          <label className="text-xs text-white/50">Event Date</label>
          <input className="input-field" type="date" required value={form.event_date?.slice(0,10) || ""} onChange={update("event_date")} />
        </div>
        <div>
          <label className="text-xs text-white/50">Registration Deadline</label>
          <input className="input-field" type="date" value={form.registration_deadline?.slice(0,10) || ""} onChange={update("registration_deadline")} />
        </div>
        <div>
          <label className="text-xs text-white/50">Start Time</label>
          <input className="input-field" type="time" value={form.start_time || ""} onChange={update("start_time")} />
        </div>
        <div>
          <label className="text-xs text-white/50">End Time</label>
          <input className="input-field" type="time" value={form.end_time || ""} onChange={update("end_time")} />
        </div>
        <input className="input-field" type="number" min="1" placeholder="Total Seats" required disabled={!!id}
          value={form.total_seats} onChange={update("total_seats")} />
        <input className="input-field" placeholder="Banner Image URL" value={form.banner_image || ""} onChange={update("banner_image")} />
        <textarea className="input-field sm:col-span-2" placeholder="Rules" rows={2} value={form.rules || ""} onChange={update("rules")} />
        <button className="btn-primary sm:col-span-2">{id ? "Save Changes" : "Create Event & Generate Seats"}</button>
      </form>
      {!id && <p className="text-xs text-white/40">Seats are generated automatically (A1, A2 … 10 per row) right after the event is created.</p>}
    </div>
  );
}
