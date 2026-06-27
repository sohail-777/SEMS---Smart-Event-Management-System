import { useEffect, useState } from "react";
import api from "../../services/api";

export default function Notifications() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.get("/notifications").then((res) => setItems(res.data));
    api.put("/notifications/read");
  }, []);

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <p className="eyebrow">NOTIFICATIONS</p>
        <h1 className="font-display text-3xl">Updates</h1>
      </div>
      {items.length === 0 && <p className="text-white/50">No notifications yet.</p>}
      <div className="space-y-3">
        {items.map((n) => (
          <div key={n.notification_id} className="glass p-4 text-sm flex justify-between">
            <span>{n.message}</span>
            <span className="text-xs text-white/40 font-mono">{n.created_at}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
