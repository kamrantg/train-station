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
    <div className="bg-white rounded-lg shadow-lg overflow-hidden flex flex-col h-full">
      <div className="bg-linear-to-r from-blue-500 to-blue-600 text-white p-4">
        <h2 className="text-lg font-semibold">Stations</h2>
        <p className="text-sm text-blue-100">
          {stations.length} stations found
        </p>
      </div>
      <div className="overflow-y-auto flex-1">
        {stations.length === 0 ? (
          <div className="p-6 text-center text-gray-500">
            No stations found. Try adjusting your filter.
          </div>
        ) : (
          <ul className="divide-y">
            {stations.map((station) => (
              <li
                key={station.id}
                onClick={() => onStationSelect(station)}
                className={`p-4 cursor-pointer transition-colors ${
                  selectedStationId === station.id
                    ? "bg-blue-50 border-l-4 border-blue-500"
                    : "hover:bg-gray-50"
                }`}
              >
                <div className="font-medium text-gray-900">{station.name}</div>
                <div className="text-sm text-gray-600">{station.city}</div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};
