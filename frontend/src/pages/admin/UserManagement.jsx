import { useEffect, useState } from "react";
import api from "../../services/api";

export default function UserManagement() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  function load() {
    api.get("/users", { params: { search } }).then((res) => setUsers(res.data));
  }
  useEffect(() => { load(); }, []); // eslint-disable-line

  async function toggleStatus(u) {
    const status = u.status === "active" ? "disabled" : "active";
    await api.put(`/users/${u.user_id}/status`, { status });
    load();
  }

  return (
    <div className="space-y-6">
      <div>
        <p className="eyebrow">USER MANAGEMENT</p>
        <h1 className="font-display text-3xl">All participants</h1>
      </div>
      <form onSubmit={(e) => { e.preventDefault(); load(); }} className="flex gap-3">
        <input className="input-field max-w-xs" placeholder="Search by name or email"
          value={search} onChange={(e) => setSearch(e.target.value)} />
        <button className="btn-primary">Search</button>
      </form>

      <div className="glass overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-white/40 text-xs uppercase font-mono">
            <tr className="border-b border-white/10">
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Email</th>
              <th className="p-3 text-left">Phone</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.user_id} className="border-b border-white/5">
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3 font-mono">{u.phone || "—"}</td>
                <td className="p-3 capitalize">{u.status}</td>
                <td className="p-3">
                  <button onClick={() => toggleStatus(u)} className="btn-ghost text-xs">
                    {u.status === "active" ? "Disable" : "Enable"}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
