import { useEffect, useState } from "react";
import api from "../api";

export default function Admins() {
  const [admins, setAdmins] = useState([]);
  const [adminId, setAdminId] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const load = () => api.get("/api/admin/admins").then((r) => setAdmins(r.data)).catch(() => setMessage("Could not load admins."));
  useEffect(() => { load(); }, []);

  const add = async (e) => {
    e.preventDefault();
    try {
      await api.post("/api/admin/admins", { adminId, password });
      setAdminId(""); setPassword(""); setMessage("Admin added."); load();
    } catch {
      setMessage("Could not add. Use a new ID and a password of 8 or more characters.");
    }
  };
  const toggle = (id) => api.put(`/api/admin/admins/${id}/toggle`).then(load).catch(() => setMessage("Could not change this admin."));

  return (
    <>
      <h1 className="mb-4 text-3xl font-extrabold">Admins ({admins.length})</h1>
      <form onSubmit={add} className="card-x mb-4 flex flex-col gap-3 sm:flex-row">
          <input className="field" placeholder="New admin ID" value={adminId} onChange={(e) => setAdminId(e.target.value)} required />
          <input className="field" type="password" placeholder="Password" minLength={8} value={password} onChange={(e) => setPassword(e.target.value)} required />
          <button className="cta whitespace-nowrap">Add admin</button>
        </form>
      <p role="status" className="mb-2">{message}</p>
      <ul className="card-x divide-y divide-slate-200">
        {admins.map((a) => (
          <li key={a.id} className="flex items-center justify-between py-3">
            <span><strong>{a.adminId}</strong> {a.enabled ? "" : "(Disabled)"}</span>
            {(
              <button onClick={() => toggle(a.id)} className="cursor-pointer font-semibold text-brand">{a.enabled ? "Disable" : "Enable"}</button>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}
