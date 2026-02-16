import type { StationRepository } from "../../infrastructure/station";

export class GetStationsUseCase {
  constructor(private readonly stationRepository: StationRepository) {}
  execute() {
    return this.stationRepository.getStations();
  }
}
