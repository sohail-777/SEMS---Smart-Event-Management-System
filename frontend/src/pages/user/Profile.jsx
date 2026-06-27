import { useState } from "react";
import api from "../../services/api";
import { useAuth } from "../../context/AuthContext";

export default function Profile() {
  const { user, setUser } = useAuth();
  const [form, setForm] = useState({ name: user?.name || "", phone: user?.phone || "", password: "" });
  const [msg, setMsg] = useState("");

  async function submit(e) {
    e.preventDefault();
    await api.put("/users/profile", form);
    const updated = { ...user, name: form.name, phone: form.phone };
    localStorage.setItem("sems_user", JSON.stringify(updated));
    setUser(updated);
    setMsg("Profile updated");
    setForm({ ...form, password: "" });
  }

  return (
    <div className="max-w-md mx-auto glass p-8 space-y-5">
      <p className="eyebrow">PROFILE</p>
      <h1 className="font-display text-2xl">Account settings</h1>
      {msg && <p className="text-cyan-glow text-sm">{msg}</p>}
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="text-xs text-white/50">Email (fixed)</label>
          <input className="input-field opacity-60" value={user?.email} disabled />
        </div>
        <input className="input-field" placeholder="Full Name" value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input className="input-field" placeholder="Phone" value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <input className="input-field" type="password" placeholder="New password (optional)" value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })} />
        <button className="btn-primary w-full">Save Changes</button>
      </form>
    </div>
  );
}
