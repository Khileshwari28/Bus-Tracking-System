import { useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import api from "../api";

const INDIA = [22.5, 79];
const DEFAULT_POINT = [28.6315, 77.2167]; // Delhi

export default function Map({ searchMode, searchId, radius = 1.0, start }) {
  const boxRef = useRef(null);
  const mapRef = useRef(null);
  const busLayer = useRef(null);
  const meLayer = useRef(null);
  const [me, setMe] = useState(start || DEFAULT_POINT); // click the map to change
  const [status, setStatus] = useState("Loading buses...");

  useEffect(() => {
    const map = L.map(boxRef.current, { preferCanvas: true }).setView(start || INDIA, start ? 13 : 5);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);
    map.on("click", (e) => setMe([e.latlng.lat, e.latlng.lng]));
    busLayer.current = L.layerGroup().addTo(map);
    meLayer.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    return () => map.remove();
  }, []);

  useEffect(() => {
    if (!searchMode) {
      setStatus("Go back and choose a search.");
      return;
    }
    let cancelled = false;
    let firstLoad = true;

    meLayer.current.clearLayers();
    if (searchMode === "nearby") {
      const circle = L.circle(me, { radius: radius * 1000, color: "#2563eb" }).addTo(meLayer.current);
      mapRef.current.fitBounds(circle.getBounds());
    }

    const load = async () => {
      let url = "/api/buses";
      let params = {};
      if (searchMode === "single") {
        url = "/api/buses/search";
        params = { number: searchId };
      } else if (searchMode === "nearby") {
        url = "/api/buses/nearby";
        params = { lat: me[0], lng: me[1], radius };
      }

      try {
        const { data } = await api.get(url, { params });
        if (cancelled) return;
        busLayer.current.clearLayers();
        data.forEach((bus) => {
          const popup = document.createElement("b");
          popup.textContent = bus.number;
          L.circleMarker([bus.lat, bus.lng], { radius: 6, color: "#ffffff", weight: 2, fillColor: "#2563eb", fillOpacity: 1 })
            .bindPopup(popup)
            .addTo(busLayer.current);
        });
        setStatus(data.length ? `${data.length} bus(es) found` : searchMode === "single" ? "This bus is not reporting right now" : "No buses found");
        if (firstLoad && searchMode !== "nearby" && data.length) {
          mapRef.current.fitBounds(data.map((b) => [b.lat, b.lng]), { maxZoom: 15 });
        }
        firstLoad = false;
      } catch {
        if (!cancelled) setStatus("Could not load buses");
      }
    };

    load();
    const timer = setInterval(load, 20000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [searchMode, searchId, radius, me]);

  return (
    <div className="relative w-full h-screen">
      <div ref={boxRef} className="w-full h-full" />
      <div className="absolute bottom-6 left-4 z-[1000] right-4 w-fit rounded-xl bg-white px-4 py-3 font-semibold text-ink shadow-lg">
        {status}
        {searchMode === "nearby" && " (click the map to set your location)"}
      </div>
    </div>
  );
}
