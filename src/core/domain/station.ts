export interface Station {
  id: number;
  name: string;
  city: string;
  lat: number;
  lng: number;
}

export function filterStationsByCity(
  stations: Station[],
  city: string,
): Station[] {
  if (!city) return stations;
  return stations.filter((item) =>
    item.city.toLowerCase().includes(city.toLowerCase()),
  );
}
