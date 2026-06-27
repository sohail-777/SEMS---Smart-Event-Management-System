import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const userLinks = [
    ["Dashboard", "/dashboard"],
    ["Events", "/events"],
    ["My Bookings", "/my-bookings"],
    ["Notifications", "/notifications"],
    ["Profile", "/profile"],
  ];
  const adminLinks = [
    ["Dashboard", "/admin"],
    ["Events", "/admin/events"],
    ["Users", "/admin/users"],
    ["Feedback", "/admin/feedback"],
    ["Analytics", "/admin/analytics"],
  ];
  const links = user?.role === "admin" ? adminLinks : userLinks;

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 backdrop-blur-md bg-void/70">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3">
        <Link to="/" className="font-display text-lg tracking-wide text-white">
          SEM<span className="text-cyan-glow">S</span>
        </Link>

        {user && (
          <nav className="hidden md:flex gap-6 text-sm font-medium text-white/70">
            {links.map(([label, path]) => (
              <Link key={path} to={path} className="hover:text-cyan-glow transition-colors">
                {label}
              </Link>
            ))}
          </nav>
        )}

        <div className="flex items-center gap-3">
          {user ? (
            <>
              <span className="hidden sm:inline text-xs text-white/50 font-mono">
                {user.name} · {user.role}
              </span>
              <button
                onClick={() => { logout(); navigate("/login"); }}
                className="btn-ghost text-sm"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn-ghost text-sm">Login</Link>
              <Link to="/register" className="btn-primary text-sm">Register</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
