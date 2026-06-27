import { useEffect, useState } from "react";
import api from "../../services/api";

export default function FeedbackManagement() {
  const [rows, setRows] = useState([]);

  useEffect(() => {
    api.get("/feedback").then((res) => setRows(res.data));
  }, []);

  const byEvent = {};
  rows.forEach((r) => {
    byEvent[r.event_title] = byEvent[r.event_title] || [];
    byEvent[r.event_title].push(r.rating);
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">FEEDBACK</p>
        <h1 className="font-display text-3xl">Participant feedback</h1>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {Object.entries(byEvent).map(([title, ratings]) => (
          <div key={title} className="glass p-5">
            <p className="font-display text-sm">{title}</p>
            <p className="text-2xl text-cyan-glow">{(ratings.reduce((a,b)=>a+b,0)/ratings.length).toFixed(1)} ★</p>
            <p className="text-xs text-white/50">{ratings.length} responses</p>
          </div>
        ))}
      </div>

      <div className="glass divide-y divide-white/5">
        {rows.map((r) => (
          <div key={r.feedback_id} className="p-4 text-sm">
            <div className="flex justify-between">
              <span className="font-display">{r.event_title}</span>
              <span className="text-amber-glow">{"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}</span>
            </div>
            <p className="text-white/60 text-xs mt-1">{r.user_name}: {r.comments || "No comment"}</p>
          </div>
        ))}
        {rows.length === 0 && <p className="p-4 text-white/40 text-center">No feedback yet.</p>}
      </div>
    </div>
  );
}
