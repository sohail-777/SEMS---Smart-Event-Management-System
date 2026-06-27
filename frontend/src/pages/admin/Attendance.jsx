import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";

export default function Attendance() {
  const { id } = useParams();
  const [rows, setRows] = useState([]);
  const [search, setSearch] = useState("");

  function load() {
    api.get(`/attendance/event/${id}`).then((res) => setRows(res.data));
  }
  useEffect(() => { load(); }, [id]);

  async function mark(bookingId, status) {
    await api.put(`/attendance/${bookingId}`, { status });
    load();
  }

  const filtered = rows.filter((r) => r.student_name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">ATTENDANCE</p>
        <h1 className="font-display text-3xl">Mark attendance</h1>
      </div>
      <input className="input-field max-w-xs" placeholder="Search participant"
        value={search} onChange={(e) => setSearch(e.target.value)} />

      <div className="glass overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-white/40 text-xs uppercase font-mono">
            <tr className="border-b border-white/10">
              <th className="p-3 text-left">Student</th>
              <th className="p-3 text-left">Seat</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Mark</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r) => (
              <tr key={r.booking_id} className="border-b border-white/5">
                <td className="p-3">{r.student_name}<br /><span className="text-white/40 text-xs">{r.email}</span></td>
                <td className="p-3 font-mono">{r.seat_number}</td>
                <td className="p-3">{r.attendance_status}</td>
                <td className="p-3 space-x-2">
                  <button onClick={() => mark(r.booking_id, "Present")} className="btn-ghost text-xs">Present</button>
                  <button onClick={() => mark(r.booking_id, "Absent")} className="btn-ghost text-xs">Absent</button>
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr><td colSpan={4} className="p-4 text-center text-white/40">No participants found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
