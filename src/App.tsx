import { useState, useCallback, useMemo, useRef, useEffect } from "react";
import { useStations } from "./hooks/useStations";
import { filterStationsByCity } from "./core/domain/station";
import { StationMap } from "./components/StationMap";
import { StationsList } from "./components/StationsList";
import { CityFilter } from "./components/CityFilter";
import type { Station } from "./core/domain/station";
import type { MapHandle } from "./components/StationMap";

export const App = () => {
  const { stations, loading, error, fetchStations } = useStations({
    immediately: true,
  });

  // Initialize city filter from URL search params
  const [cityFilter, setCityFilter] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("city") || "";
  });

  const [selectedStationId, setSelectedStationId] = useState<number | null>(
    null,
  );

  const mapRef = useRef<MapHandle>(null);
  const stationsListRef = useRef<HTMLDivElement>(null);

  // Update URL with city filter
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (cityFilter) {
      params.set("city", cityFilter);
    } else {
      params.delete("city");
    }
    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}?${params.toString()}`,
    );
  }, [cityFilter]);

  const filteredStations = useMemo(
    () => filterStationsByCity(stations, cityFilter),
    [stations, cityFilter],
  );

  const handleStationSelect = useCallback((station: Station) => {
    setSelectedStationId(station.id);
    // Trigger map to zoom to this station
    mapRef.current?.zoomToStation(station);
  }, []);

  const handleCityFilterChange = (value: string) => {
    setCityFilter(value);
    setSelectedStationId(null);
  };

  const handleMapMarkerClick = useCallback((station: Station) => {
    setSelectedStationId(station.id);
    // Scroll sidebar to this station after a brief delay
    setTimeout(() => {
      const elem = stationsListRef.current?.querySelector(
        `[data-station-id="${station.id}"]`,
      );
      if (elem) {
        elem.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, 50);
  }, []);

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-amber-500 mb-4"></div>
          <p className="text-slate-300 font-medium">
            Loading train stations...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
        <div className="text-center bg-slate-800 p-8 rounded-lg shadow-xl border border-slate-700">
          <h2 className="text-xl font-semibold text-red-400 mb-2">
            Error Loading Stations
          </h2>
          <p className="text-slate-300 mb-4">{error.message}</p>
          <button
            onClick={() => fetchStations()}
            className="bg-amber-500 hover:bg-amber-600 text-white font-medium py-2 px-4 rounded-lg transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-screen flex flex-col bg-linear-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Header */}
      <header className="bg-linear-to-r from-slate-900 to-slate-800 text-white shadow-2xl p-6 border-b border-slate-700">
        <h1 className="text-3xl font-bold text-amber-400">
          🚆 German Train Stations
        </h1>
        <p className="text-slate-300 mt-2">
          Explore {stations.length} train stations across Germany
        </p>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden flex flex-col lg:flex-row gap-4 p-4">
        {/* Left Sidebar */}
        <div className="w-full lg:w-96 flex flex-col gap-4 overflow-hidden">
          <CityFilter value={cityFilter} onChange={handleCityFilterChange} />
          <div className="flex-1 overflow-hidden" ref={stationsListRef}>
            <StationsList
              stations={filteredStations}
              selectedStationId={selectedStationId}
              onStationSelect={handleStationSelect}
            />
          </div>
        </div>

        {/* Map */}
        <div className="flex-1 overflow-hidden">
          <StationMap
            ref={mapRef}
            stations={filteredStations}
            onMarkerClick={handleMapMarkerClick}
            selectedStationId={selectedStationId}
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-800 border-t border-slate-700 p-4 text-center text-slate-400 text-sm">
        <p>
          Showing{" "}
          <span className="font-semibold text-amber-400">
            {filteredStations.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-amber-400">
            {stations.length}
          </span>{" "}
          stations
          {cityFilter && ` • Filter: ${cityFilter}`}
        </p>
      </footer>
    </div>
  );
};

export default App;
