import { useEffect, useState } from "react";
import api from "../../services/api";

function Bar({ label, value, max, suffix = "" }) {
  const pct = max ? Math.round((value / max) * 100) : 0;
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-white/60">
        <span>{label}</span><span className="font-mono">{value}{suffix}</span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-cyan-glow to-violet-glow" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

export default function Analytics() {
  const [data, setData] = useState(null);

  useEffect(() => {
    api.get("/analytics/events").then((res) => setData(res.data));
  }, []);

  if (!data) return <p className="text-white/50">Loading analytics…</p>;

  const maxPopularity = Math.max(1, ...data.popularity.map((p) => p.registrations));
  const maxOccupancy = Math.max(1, ...data.occupancy.map((o) => o.total_seats));

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">ANALYTICS</p>
        <h1 className="font-display text-3xl">Event performance</h1>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="glass p-5 space-y-3">
          <h2 className="font-display text-sm text-cyan-glow">Event Popularity (by registrations)</h2>
          {data.popularity.map((p) => (
            <Bar key={p.title} label={p.title} value={p.registrations} max={maxPopularity} />
          ))}
        </div>

        <div className="glass p-5 space-y-3">
          <h2 className="font-display text-sm text-cyan-glow">Seat Occupancy</h2>
          {data.occupancy.map((o) => (
            <Bar key={o.title} label={o.title} value={o.booked_seats} max={maxOccupancy} suffix={`/${o.total_seats}`} />
          ))}
        </div>

        <div className="glass p-5 space-y-3">
          <h2 className="font-display text-sm text-cyan-glow">Registrations Per Month</h2>
          {data.monthly.map((m) => (
            <Bar key={m.month} label={m.month} value={m.count} max={Math.max(1, ...data.monthly.map((x) => x.count))} />
          ))}
        </div>

        <div className="glass p-5 space-y-3">
          <h2 className="font-display text-sm text-cyan-glow">Category-wise Events</h2>
          {data.category.map((c) => (
            <Bar key={c.category || "uncategorized"} label={c.category || "Uncategorized"} value={c.count} max={Math.max(1, ...data.category.map((x) => x.count))} />
          ))}
        </div>

        <div className="glass p-5 space-y-3 md:col-span-2">
          <h2 className="font-display text-sm text-cyan-glow">Attendance & Feedback Ratings</h2>
          {data.attendance.map((a) => {
            const total = Number(a.total) || 1;
            const presentPct = Math.round((Number(a.present) / total) * 100);
            const rating = data.ratings.find((r) => r.title === a.title);
            return (
              <div key={a.title} className="flex justify-between items-center text-xs text-white/60 border-b border-white/5 pb-2">
                <span>{a.title}</span>
                <span className="font-mono">{presentPct}% attended · {rating?.avg_rating ? `${rating.avg_rating}★` : "no ratings"}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
