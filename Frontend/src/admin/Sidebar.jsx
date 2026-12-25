import { useNavigate } from "react-router-dom";

export default function Sidebar({ tabs, activeTab, setActiveTab, open, onClose }) {
  const navigate = useNavigate();
  return (
    <aside className={`fixed inset-y-0 left-0 z-[1100] w-64 flex-col overflow-y-auto md:static md:w-56 ${open ? "flex" : "hidden"} border-r border-slate-200 bg-white p-3`}>
      <button onClick={onClose} aria-label="Close menu" className="cursor-pointer self-end p-2 text-2xl">✕ <span className="text-base">Close</span></button>
      <h2 className="p-3 text-xl font-extrabold">
        Admin
      </h2>
      {tabs.map((t) => (
        <button key={t} onClick={() => { setActiveTab(t); if (window.innerWidth < 768) onClose(); }}
          className={`cursor-pointer rounded-lg p-3 text-left ${activeTab === t ? "bg-blue-50 font-semibold text-brand" : "hover:bg-paper"}`}>
          {t}
        </button>
      ))}
      <button className="mt-auto cursor-pointer p-3 text-left" onClick={() => { localStorage.clear(); navigate("/"); }}>Log out</button>
    </aside>
  );
}