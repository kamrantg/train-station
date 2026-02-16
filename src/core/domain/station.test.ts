import { describe, it, expect } from "vitest";
import { filterStationsByCity, type Station } from "./station";

describe("Station Domain", () => {
  describe("filterStationsByCity", () => {
    const mockStations: Station[] = [
      {
        id: 1,
        name: "Berlin Hauptbahnhof",
        city: "Berlin",
        lat: 52.5255,
        lng: 13.3675,
      },
      {
        id: 2,
        name: "Munich Central Station",
        city: "Munich",
        lat: 48.1408,
        lng: 11.562,
      },
      {
        id: 3,
        name: "Berlin Spandau",
        city: "Berlin",
        lat: 52.5344,
        lng: 13.2,
      },
      {
        id: 4,
        name: "Hamburg Central",
        city: "Hamburg",
        lat: 53.5528,
        lng: 10.0074,
      },
    ];

    it("should return all stations when city filter is empty", () => {
      const result = filterStationsByCity(mockStations, "");
      expect(result).toHaveLength(4);
      expect(result).toEqual(mockStations);
    });

    it("should filter stations by exact city name", () => {
      const result = filterStationsByCity(mockStations, "Berlin");
      expect(result).toHaveLength(2);
      expect(result.every((s) => s.city === "Berlin")).toBe(true);
    });

    it("should filter stations case-insensitively", () => {
      const result = filterStationsByCity(mockStations, "berlin");
      expect(result).toHaveLength(2);
      expect(result.every((s) => s.city === "Berlin")).toBe(true);
    });

    it("should filter stations by partial city name", () => {
      const result = filterStationsByCity(mockStations, "Ber");
      expect(result).toHaveLength(2);
    });

    it("should return empty array when no stations match", () => {
      const result = filterStationsByCity(mockStations, "Tokyo");
      expect(result).toHaveLength(0);
    });

    it("should handle mixed case filtering", () => {
      const result = filterStationsByCity(mockStations, "mUniCh");
      expect(result).toHaveLength(1);
      expect(result[0].city).toBe("Munich");
    });
  });
});
