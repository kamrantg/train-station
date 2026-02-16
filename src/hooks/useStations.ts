import { useEffect, useState } from "react";
import type { Station } from "../core/domain/station";
import { getStationsUseCase } from "../core";

interface UseStationsResult {
  stations: Station[];
  loading: boolean;
  error: Error | null;
  fetchStations: () => Promise<void>;
}

interface UseStations {
  immediately?: boolean;
}

export const useStations = ({
  immediately = false,
}: UseStations = {}): UseStationsResult => {
  const [stations, setStations] = useState<Station[]>([]);
  const [loading, setLoading] = useState(immediately);
  const [error, setError] = useState<Error | null>(null);

  const fetchStations = async () => {
    setLoading(true);
    try {
      const response = await getStationsUseCase.execute();
      setStations(response);
      setError(null);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (immediately) fetchStations();
  }, [immediately]);

  return { stations, loading, error, fetchStations };
};
