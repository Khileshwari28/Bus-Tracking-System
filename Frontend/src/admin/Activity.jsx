import { useEffect, useState } from "react";
import api from "../api";

export default function Activity() {
  const [logs, setLogs] = useState([]);
  useEffect(() => { api.get("/api/admin/audit").then((r) => setLogs(r.data)).catch(() => {}); }, []);
  return (
    <>
      <h1 className="mb-4 text-3xl font-extrabold">Activity log</h1>
      <ul className="card-x divide-y divide-slate-200">
        {!logs.length && <li>No activity to show.</li>}
        {logs.map((l) => (
          <li key={l.id} className="py-2"><strong>{l.admin}</strong> {l.action}, {new Date(l.at).toLocaleString()}</li>
        ))}
      </ul>
    </>
  );
}