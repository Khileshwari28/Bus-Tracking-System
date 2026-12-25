import { useLocation, useNavigate } from "react-router-dom";
import Map from "./Map";

export default function MapPage() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const start = state?.lat != null ? [state.lat, state.lng] : undefined;

  return (
    <div className="h-screen w-full relative">
      <Map
        searchMode={state?.mode || ""}
        searchId={state?.id || ""}
        radius={state?.radius || 1.0}
        start={start}
      />
      <button
        onClick={() => navigate("/search")}
        className="cta absolute top-4 right-4 z-[1000] shadow-lg"
      >
        Back to Search
      </button>
    </div>
  );
}
