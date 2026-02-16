import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { LatLng, LatLngBounds, Icon } from "leaflet";
import { forwardRef, useImperativeHandle, useEffect } from "react";
import type { Station } from "../core/domain/station";
import "leaflet/dist/leaflet.css";

export interface MapHandle {
  zoomToStation: (station: Station) => void;
}

interface StationMapProps {
  stations: Station[];
  onMarkerClick: (station: Station) => void;
  selectedStationId: number | null;
}

// Germany bounds - restrict panning to these boundaries
const GERMANY_BOUNDS = new LatLngBounds(
  [47.27, 5.87], // Southwest corner (lat, lng)
  [55.06, 15.04], // Northeast corner (lat, lng)
);

// Germany's approximate center
const GERMANY_CENTER: [number, number] = [51.1657, 10.4515];
const DEFAULT_ZOOM = 6;

// Custom icon for markers
const createIcon = (isSelected: boolean) => {
  return new Icon({
    iconUrl: isSelected
      ? "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png"
      : "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-blue.png",
    shadowUrl:
      "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
  });
};

// Map inner component to handle imperative methods
const MapContent = forwardRef<
  MapHandle,
  StationMapProps & { onMapReady?: () => void }
>(({ stations, onMarkerClick, selectedStationId }, ref) => {
  const map = useMap();

  useImperativeHandle(ref, () => ({
    zoomToStation: (station: Station) => {
      map.setView(new LatLng(station.lat, station.lng), 16, {
        animate: true,
        duration: 0.5,
      });
    },
  }));

  useEffect(() => {
    // Enable wheel scroll zoom
    map.scrollWheelZoom.enable();

    // Restrict panning to Germany bounds
    map.setMaxBounds(GERMANY_BOUNDS);

    // Keep map within bounds on drag
    const onDrag = () => {
      if (!GERMANY_BOUNDS.contains(map.getCenter())) {
        map.panInsideBounds(GERMANY_BOUNDS, { animate: true });
      }
    };

    map.on("drag", onDrag);

    return () => {
      map.off("drag", onDrag);
    };
  }, [map]);

  return (
    <>
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {stations.map((station) => {
        const isSelected = selectedStationId === station.id;
        return (
          <Marker
            key={station.id}
            position={new LatLng(station.lat, station.lng)}
            icon={createIcon(isSelected)}
            eventHandlers={{
              click: () => onMarkerClick(station),
            }}
          >
            <Popup>
              <div className="font-semibold text-gray-900">{station.name}</div>
              <div className="text-sm text-gray-700 mt-1">{station.city}</div>
              <div className="text-xs text-gray-500 mt-2">
                Lat: {station.lat.toFixed(4)}, Lng: {station.lng.toFixed(4)}
              </div>
            </Popup>
          </Marker>
        );
      })}
    </>
  );
});

MapContent.displayName = "MapContent";

export const StationMap = forwardRef<MapHandle, StationMapProps>(
  ({ stations, onMarkerClick, selectedStationId }, ref) => {
    return (
      <div className="w-full h-full rounded-lg overflow-hidden shadow-2xl border border-slate-700">
        <MapContainer
          center={GERMANY_CENTER}
          zoom={DEFAULT_ZOOM}
          scrollWheelZoom={true}
          className="w-full h-full"
          maxBounds={GERMANY_BOUNDS}
          maxBoundsViscosity={1.0}
        >
          <MapContent
            ref={ref}
            stations={stations}
            onMarkerClick={onMarkerClick}
            selectedStationId={selectedStationId}
          />
        </MapContainer>
      </div>
    );
  },
);

StationMap.displayName = "StationMap";
