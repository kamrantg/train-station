// core/infrastructure/station/index.ts
import type { Station } from "../../domain/station";
import { httpClient } from "../httpClient";

const STATION_ENDPOINTS = {
  GET_STATIONS:
    "neysidev/bbd40032f0f4e167a1e6a8b3e99a490c/raw/fc7dc242f41393845d90edaa99e32e28f1ddfe24/train-stations.json",
};

export class StationRepository {
  async getStations(): Promise<Station[]> {
    const response = await httpClient.get<Station[]>(
      STATION_ENDPOINTS.GET_STATIONS,
    );
    return response.data;
  }
}
