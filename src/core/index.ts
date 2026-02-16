import { GetStationsUseCase } from "./application/stations-usecases";
import { StationRepository } from "./infrastructure/station";

const stationRepository = new StationRepository();
const getStationsUseCase = new GetStationsUseCase(stationRepository);

export { getStationsUseCase };
