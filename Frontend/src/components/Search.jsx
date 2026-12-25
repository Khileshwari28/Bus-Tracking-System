import React from "react";
import NavBar from "./NavBar";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../api";


function Search() {
  const navigate = useNavigate();
  const [searchId, setSearchId] = useState("");
  const [radius, setRadius] = useState(1.0);

  const [numbers, setNumbers] = useState([]);
  const [place, setPlace] = useState("");
  const [message, setMessage] = useState("");
  const [notices, setNotices] = useState([]);
  useEffect(() => { api.get("/api/announcements").then((r) => setNotices(r.data)).catch(() => {}); }, []);

  useEffect(() => {
    api.get("/api/buses/numbers")
      .then((res) => setNumbers(res.data))
      .catch(() => setNumbers([]));
  }, []);

  const showNearby = (lat, lng) =>
    navigate("/map", { state: { mode: "nearby", radius, lat, lng } });

  const useMyLocation = () => {
    if (!navigator.geolocation) {
      setMessage("Location is not supported. Type a place instead.");
      return;
    }
    setMessage("Finding your location...");
    navigator.geolocation.getCurrentPosition(
      (pos) => showNearby(pos.coords.latitude, pos.coords.longitude),
      () => setMessage("Location not allowed. Type a place instead."),
      { timeout: 10000 }
    );
  };

  const usePlace = async () => {
    if (!place.trim()) return;
    setMessage("Searching...");
    try {
      const res = await fetch(
        "https://nominatim.openstreetmap.org/search?format=json&limit=1&q=" +
          encodeURIComponent(place)
      );
      const found = await res.json();
      if (!found.length) {
        setMessage("Place not found. Try adding the city name.");
        return;
      }
      showNearby(Number(found[0].lat), Number(found[0].lon));
    } catch {
      setMessage("Could not search. Please try again.");
    }
  };

  const handleSearch = (mode) => {
    if (mode === "single" && !searchId) {
      setMessage("Enter a bus number first.");
      return;
    }
    
    navigate('/map', { 
      state: { 
        mode,
        id: mode === "single" ? searchId.toString() : "", // Convert to string
        radius: mode === "nearby" ? radius : 0.01
      } 
    });
  };


  return (
    <div className="flex min-h-screen flex-col">
      <NavBar />
      <main className="mx-auto w-full max-w-4xl px-4 py-10">
        {notices.map((n) => <p key={n.id} className="card-x mb-3">{n.message}</p>)}
        <h1 className="text-3xl font-extrabold md:text-4xl">Where’s your bus?</h1>
        <form className="mt-6 flex flex-col gap-3 sm:flex-row"
          onSubmit={(e) => { e.preventDefault(); handleSearch("single"); }}>
          <input className="field text-lg" list="bus-list" placeholder="Enter a bus number" aria-label="Bus number"
            value={searchId} onChange={(e) => setSearchId(e.target.value)} />
          <datalist id="bus-list">
            {numbers.filter((b) => b.number.toUpperCase().includes(searchId.toUpperCase())).slice(0, 100).map((b) => (
              <option key={b.number} value={b.number}>{b.active ? "Running now" : "Not reporting"}</option>
            ))}
          </datalist>
          <button className="cta whitespace-nowrap">Track bus</button>
        </form>

        <section className="card-x mt-8">
          <h2 className="text-xl font-extrabold">Buses near you</h2>
          <label className="mt-3 flex items-center gap-3">
            Radius
            <input type="range" min="0.5" max="5" step="0.1" value={radius} className="flex-1 accent-brand"
              onChange={(e) => setRadius(parseFloat(e.target.value))} />
            <strong>{radius.toFixed(1)} km</strong>
          </label>
          <button type="button" onClick={useMyLocation} className="cta mt-4 w-full">Use my location</button>
          <form className="mt-3 flex flex-col gap-3 sm:flex-row" onSubmit={(e) => { e.preventDefault(); usePlace(); }}>
            <input className="field" placeholder="Or type a place, e.g. Connaught Place, Delhi" aria-label="Place"
              value={place} onChange={(e) => setPlace(e.target.value)} />
            <button className="cta whitespace-nowrap">Search this place</button>
          </form>
        </section>

        <p role="status" className="mt-3 min-h-6 text-slate-600">{message}</p>
        <button onClick={() => handleSearch("all")} className="cursor-pointer font-semibold underline">
          Show all buses on the map
        </button>
      </main>
      <Footer />
    </div>
  );
}

export default Search;
