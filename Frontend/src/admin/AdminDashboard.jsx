import { useState } from "react";
import Sidebar from "./Sidebar";
import Students from "./Students";
import Overview from "./Overview";
import Admins from "./Admins";
import Manage from "./Manage";
import Activity from "./Activity";
import Map from "../components/Map";

const PAGES = { Overview: <Overview />, Students: <Students />, "Fleet map": <Map searchMode="all" />, Admins: <Admins />,
  "Staff and drivers": <Manage key="s" title="Staff and drivers" path="staff" fields={{ name: "Name", duty: "Job, e.g. Driver", phone: "Phone" }} />,
  Routes: <Manage key="r" title="Routes" path="routes" fields={{ name: "Route name", busNumber: "Bus number", driver: "Driver name", stops: "Stops, in order" }} />,
  Announcements: <Manage key="a" title="Announcements" path="announcements" fields={{ message: "Message for students" }} />,
  "Activity log": <Activity /> };

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [open, setOpen] = useState(() => window.innerWidth >= 768);
  return (
    <div className="flex h-screen bg-paper">
      <Sidebar tabs={Object.keys(PAGES)} activeTab={activeTab} setActiveTab={setActiveTab} open={open} onClose={() => setOpen(false)} />
      {open && <div className="fixed inset-0 z-[1050] bg-black/40 md:hidden" onClick={() => setOpen(false)} />}
      <main className="min-w-0 flex-1 overflow-auto p-4 md:p-6">
        {!open && <button onClick={() => setOpen(true)} className="mb-4 cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-2 font-semibold">☰ Menu</button>}
        {PAGES[activeTab]}</main>
    </div>
  );
}