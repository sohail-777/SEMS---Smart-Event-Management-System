import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../../services/api";

export default function Registrations() {
  const { id } = useParams();
  const [rows, setRows] = useState([]);

  useEffect(() => {
    api.get(`/bookings/event/${id}`).then((res) => setRows(res.data));
  }, [id]);

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">REGISTRATIONS</p>
        <h1 className="font-display text-3xl">Event registrations</h1>
      </div>
      <div className="glass overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-white/40 text-xs uppercase font-mono">
            <tr className="border-b border-white/10">
              <th className="p-3 text-left">Booking ID</th>
              <th className="p-3 text-left">Student</th>
              <th className="p-3 text-left">Seat</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Attendance</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.booking_id} className="border-b border-white/5">
                <td className="p-3 font-mono">{r.booking_id}</td>
                <td className="p-3">{r.student_name}</td>
                <td className="p-3 font-mono">{r.seat_number}</td>
                <td className="p-3">{r.booking_status}</td>
                <td className="p-3">{r.attendance_status}</td>
              </tr>
            ))}
            {rows.length === 0 && (
              <tr><td colSpan={5} className="p-4 text-center text-white/40">No registrations yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
