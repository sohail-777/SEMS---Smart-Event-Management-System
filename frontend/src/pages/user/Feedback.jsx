import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";

export default function Feedback() {
  const { bookingId, eventId } = useParams();
  const navigate = useNavigate();
  const [rating, setRating] = useState(5);
  const [comments, setComments] = useState("");
  const [done, setDone] = useState(false);

  async function submit(e) {
    e.preventDefault();
    await api.post("/feedback", { bookingId: Number(bookingId), eventId: Number(eventId), rating, comments });
    setDone(true);
    setTimeout(() => navigate("/my-bookings"), 1200);
  }

  if (done) return <p className="text-cyan-glow text-center mt-10">Thanks for your feedback!</p>;

  return (
    <div className="max-w-md mx-auto glass p-8 space-y-5">
      <p className="eyebrow">FEEDBACK</p>
      <h1 className="font-display text-2xl">Rate this event</h1>
      <form onSubmit={submit} className="space-y-4">
        <div className="flex gap-2 text-2xl">
          {[1, 2, 3, 4, 5].map((n) => (
            <button type="button" key={n} onClick={() => setRating(n)}
              className={n <= rating ? "text-amber-glow" : "text-white/20"}>★</button>
          ))}
        </div>
        <textarea className="input-field" rows={4} placeholder="Comments & suggestions"
          value={comments} onChange={(e) => setComments(e.target.value)} />
        <button className="btn-primary w-full">Submit Feedback</button>
      </form>
    </div>
  );
}
