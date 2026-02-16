import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { LatLng } from "leaflet";
import type { Station } from "../core/domain/station";
import "leaflet/dist/leaflet.css";

interface StationMapProps {
  stations: Station[];
  onMarkerClick: (station: Station) => void;
}

// Germany's approximate center
const GERMANY_CENTER: [number, number] = [51.1657, 10.4515];
const DEFAULT_ZOOM = 6;

export const StationMap: React.FC<StationMapProps> = ({
  stations,
  onMarkerClick,
}) => {
  return (
    <div className="w-full h-full rounded-lg overflow-hidden shadow-lg">
      <MapContainer
        center={GERMANY_CENTER}
        zoom={DEFAULT_ZOOM}
        scrollWheelZoom={false}
        className="w-full h-full"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {stations.map((station) => {
          return (
            <Marker
              key={station.id}
              position={new LatLng(station.lat, station.lng)}
              eventHandlers={{
                click: () => onMarkerClick(station),
              }}
            >
              <Popup>
                <div className="font-semibold">{station.name}</div>
                <div className="text-sm text-gray-600">{station.city}</div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};
