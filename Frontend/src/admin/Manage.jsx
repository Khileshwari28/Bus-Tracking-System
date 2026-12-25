import { useEffect, useState } from "react";
import api from "../api";

export default function Manage({ title, path, fields }) {
  const [items, setItems] = useState([]);
  const [form, setForm] = useState({});
  const [message, setMessage] = useState("");
  const url = `/api/admin/${path}`;
  const fail = () => setMessage("That didn’t work. Check the server and try again.");
  const load = () => api.get(url).then((r) => setItems(r.data)).catch(fail);
  useEffect(() => { load(); }, []);

  const add = (e) => {
    e.preventDefault();
    api.post(url, form).then(() => { setForm({}); setMessage(""); load(); }).catch(fail);
  };
  const remove = (id) => window.confirm("Delete this entry?") && api.delete(`${url}/${id}`).then(load).catch(fail);

  return (
    <>
      <h1 className="mb-4 text-3xl font-extrabold">{title}</h1>
      <form onSubmit={add} className="card-x mb-4 grid gap-3 sm:grid-cols-2">
        {Object.entries(fields).map(([key, label]) => (
          <input key={key} className="field" placeholder={label} aria-label={label} required
            value={form[key] || ""} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
        ))}
        <button className="cta">Add</button>
      </form>
      <p role="status">{message}</p>
      <ul className="card-x divide-y divide-slate-200">
        {!items.length && <li>Nothing added yet.</li>}
        {items.map((item) => (
          <li key={item.id} className="flex justify-between gap-4 py-3">
            <span>{Object.keys(fields).map((k) => item[k]).join(", ")}</span>
            <button onClick={() => remove(item.id)} className="cursor-pointer font-semibold text-red-600">Delete</button>
          </li>
        ))}
      </ul>
    </>
  );
}
