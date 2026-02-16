import type { Station } from "../core/domain/station";

interface StationsListProps {
  stations: Station[];
  selectedStationId: number | null;
  onStationSelect: (station: Station) => void;
}

export const StationsList: React.FC<StationsListProps> = ({
  stations,
  selectedStationId,
  onStationSelect,
}) => {
  return (
    <div className="bg-slate-800 rounded-lg shadow-2xl overflow-hidden flex flex-col h-full border border-slate-700">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-4 border-b border-slate-700">
        <h2 className="text-lg font-semibold text-amber-400">Stations</h2>
        <p className="text-sm text-slate-300">
          {stations.length} stations found
        </p>
      </div>
      <div className="overflow-y-auto flex-1">
        {stations.length === 0 ? (
          <div className="p-6 text-center text-slate-400">
            No stations found. Try adjusting your filter.
          </div>
        ) : (
          <ul className="divide-y divide-slate-700">
            {stations.map((station) => (
              <li
                key={station.id}
                data-station-id={station.id}
                onClick={() => onStationSelect(station)}
                className={`p-4 cursor-pointer transition-all duration-200 ${
                  selectedStationId === station.id
                    ? "bg-gradient-to-r from-amber-600/30 to-amber-600/10 border-l-4 border-amber-500 text-amber-100"
                    : "bg-slate-800 text-slate-200 hover:bg-slate-700/70 border-l-4 border-transparent"
                }`}
              >
                <div className="font-semibold">{station.name}</div>
                <div className="text-sm text-slate-400">{station.city}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
