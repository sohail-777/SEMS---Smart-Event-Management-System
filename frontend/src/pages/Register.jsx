import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function update(field) {
    return (e) => setForm({ ...form, [field]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await register(form);
      navigate("/login");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-md mx-auto glass p-8 mt-10">
      <p className="eyebrow mb-2">JOIN SEMS</p>
      <h1 className="font-display text-2xl mb-6">Create your account</h1>
      {error && <p className="text-red-400 text-sm mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <input className="input-field" placeholder="Full Name" required value={form.name} onChange={update("name")} />
        <input className="input-field" type="email" placeholder="Email" required value={form.email} onChange={update("email")} />
        <input className="input-field" placeholder="Phone Number" value={form.phone} onChange={update("phone")} />
        <input className="input-field" type="password" placeholder="Password" required value={form.password} onChange={update("password")} />
        <input className="input-field" type="password" placeholder="Confirm Password" required value={form.confirmPassword} onChange={update("confirmPassword")} />
        <button className="btn-primary w-full" disabled={loading}>
          {loading ? "Creating account..." : "Register"}
        </button>
      </form>
      <p className="text-sm text-white/50 mt-5">
        Already have an account? <Link to="/login" className="text-cyan-glow">Login</Link>
      </p>
    </div>
  );
}
