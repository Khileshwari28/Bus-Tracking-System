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
        className="absolute top-4 right-4 bg-red-600 text-white px-4 py-2 rounded z-[1000]"
      >
        Back to Search
      </button>
    </div>
  );
}
