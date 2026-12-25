import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";

const ROLES = {
  student: { label: "Student", url: "/api/auth/login", key: "enrollmentNumber", id: "Enrollment number", ok: "Login Successful", token: "student-auth", to: "/search" },
  admin: { label: "Admin", url: "/api/admin/login", key: "adminId", id: "Admin ID", ok: "Admin Login Successful", token: "admin-auth", to: "/admin-dashboard" },
};

export default function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState("student");
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const r = ROLES[role];

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post(r.url, null, { params: { [r.key]: userId, password } });
      const msg = typeof data === "string" ? data : data?.message;
      if (msg === r.ok) {
        localStorage.setItem("token", data?.token || r.token);
        navigate(r.to);
      } else setError(msg || "Login failed. Try again.");
    } catch (err) {
      setError(err.response ? "Login failed. Check your details and try again." : "Can’t reach the server. Check your connection.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="card-x w-full max-w-md text-ink shadow-lg shadow-slate-200">
      <div className="mb-6 grid grid-cols-2 rounded-lg bg-paper p-1">
        {Object.entries(ROLES).map(([k, v]) => (
          <button type="button" key={k} aria-pressed={role === k} disabled={busy}
            onClick={() => { setRole(k); setUserId(""); setPassword(""); setError(""); }}
            className={`cursor-pointer rounded-md py-2 font-semibold ${role === k ? "bg-white shadow" : "text-slate-500"}`}>
            {v.label}
          </button>
        ))}
      </div>
      <label className="mb-4 block font-semibold">{r.id}
        <input className="field mt-1 font-normal" value={userId} onChange={(e) => setUserId(e.target.value)} autoComplete="username" required />
      </label>
      <label className="mb-5 block font-semibold">Password
        <input type="password" className="field mt-1 font-normal" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
      </label>
      <button className="cta w-full" disabled={busy}>{busy ? "Logging in…" : "Log in"}</button>
      {error && <p role="alert" className="mt-4 text-red-600">{error}</p>}
    </form>
  );
}
