import { useState, useCallback, useMemo } from "react";
import { useStations } from "./hooks/useStations";
import { filterStationsByCity } from "./core/domain/station";
import { StationMap } from "./components/StationMap";
import { StationsList } from "./components/StationsList";
import { CityFilter } from "./components/CityFilter";
import type { Station } from "./core/domain/station";

export const App = () => {
  const { stations, loading, error, fetchStations } = useStations({
    immediately: true,
  });
  const [cityFilter, setCityFilter] = useState("");
  const [selectedStationId, setSelectedStationId] = useState<number | null>(
    null,
  );

  const filteredStations = useMemo(
    () => filterStationsByCity(stations, cityFilter),
    [stations, cityFilter],
  );

  const handleStationSelect = useCallback((station: Station) => {
    setSelectedStationId(station.id);
  }, []);

  const handleCityFilterChange = (value: string) => {
    setCityFilter(value);
    setSelectedStationId(null);
  };

  if (loading) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-indigo-50">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mb-4"></div>
          <p className="text-gray-600 font-medium">Loading train stations...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-indigo-50">
        <div className="text-center bg-white p-8 rounded-lg shadow-lg">
          <h2 className="text-xl font-semibold text-red-600 mb-2">
            Error Loading Stations
          </h2>
          <p className="text-gray-600 mb-4">{error.message}</p>
          <button
            onClick={() => fetchStations()}
            className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-2 px-4 rounded-lg transition"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-screen flex flex-col bg-linear-to-br from-blue-50 to-indigo-50">
      {/* Header */}
      <header className="bg-linear-to-r from-blue-600 to-indigo-600 text-white shadow-lg p-6">
        <h1 className="text-3xl font-bold">🚆 German Train Stations</h1>
        <p className="text-blue-100 mt-2">
          Explore {stations.length} train stations across Germany
        </p>
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-hidden flex flex-col lg:flex-row gap-4 p-4">
        {/* Left Sidebar */}
        <div className="w-full lg:w-80 flex flex-col gap-4 overflow-hidden">
          <CityFilter value={cityFilter} onChange={handleCityFilterChange} />
          <div className="flex-1 overflow-hidden">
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
            stations={filteredStations}
            onMarkerClick={handleStationSelect}
          />
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 p-4 text-center text-gray-600 text-sm">
        <p>
          Showing{" "}
          <span className="font-semibold text-gray-900">
            {filteredStations.length}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-gray-900">{stations.length}</span>{" "}
          stations
          {cityFilter && ` • Filter: ${cityFilter}`}
        </p>
      </footer>
    </div>
  );
};

export default App;
