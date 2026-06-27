import { Link } from "react-router-dom";

const features = [
  ["Online Registration", "Create an account once, register for any event in seconds."],
  ["Seat Selection", "Pick your exact seat on a live, visual seat map."],
  ["Live Seat Availability", "Seats lock the instant they're booked — no double-booking."],
  ["Attendance Tracking", "Organizers mark presence in real time, no paper lists."],
  ["Feedback System", "Rate events afterward so future ones get better."],
];

export default function Landing() {
  return (
    <div className="space-y-20">
      <section className="text-center pt-10 pb-6 bg-grid-fade rounded-3xl">
        <p className="eyebrow mb-4">PLAN · BOOK · ATTEND · MANAGE</p>
        <h1 className="font-display text-4xl md:text-6xl font-extrabold leading-tight">
          Discover and book
          <br />
          <span className="bg-gradient-to-r from-cyan-glow to-violet-glow bg-clip-text text-transparent">
            exciting events
          </span>
        </h1>
        <p className="text-white/60 max-w-xl mx-auto mt-5">
          SEMS is a complete event lifecycle platform — create events, reserve real seats,
          track attendance, and collect feedback, all from one console.
        </p>
        <div className="flex justify-center gap-4 mt-8">
          <Link to="/events" className="btn-primary">Explore Events</Link>
          <Link to="/register" className="btn-ghost">Register</Link>
        </div>
      </section>

      <section className="grid md:grid-cols-5 gap-4">
        {features.map(([title, desc]) => (
          <div key={title} className="glass p-5">
            <h3 className="font-display text-sm text-cyan-glow mb-2">{title}</h3>
            <p className="text-xs text-white/60">{desc}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
