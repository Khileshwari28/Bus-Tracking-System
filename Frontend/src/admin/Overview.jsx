import { useEffect, useState } from "react";
import api from "../api";

export default function Overview() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");
  useEffect(() => {
    Promise.all(["/api/admin/students", "/api/admin/admins", "/api/buses"].map((u) => api.get(u)))
      .then(([s, a, b]) => setStats({
        "Total students": s.data.length,
        "Enabled students": s.data.filter((x) => x.enabled).length,
        "Disabled students": s.data.filter((x) => !x.enabled).length,
        "Admins": a.data.length,
        "Buses reporting now": b.data.length,
      }))
      .catch(() => setError("Could not load the overview. Refresh to try again."));
  }, []);
  if (!stats) return <p>{error || "Loading…"}</p>;
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {Object.entries(stats).map(([label, value]) => (
        <div key={label} className="card-x"><p className="text-slate-500">{label}</p><p className="text-3xl font-extrabold">{value}</p></div>
      ))}
    </div>
  );
}
