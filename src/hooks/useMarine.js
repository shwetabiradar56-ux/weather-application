import { useCallback } from 'react';
import { getMarineWeather } from '../services/weatherApi';
import { useWeatherContext } from '../context/WeatherContext';

export const useMarine = () => {
  const {
    marineCoords,
    units,
    setIsLoading,
    setError,
    marine,
    setMarine,
  } = useWeatherContext();

  const fetchMarine = useCallback(async (lat = marineCoords.lat, lon = marineCoords.lon) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const query = `${lat},${lon}`;
      const data = await getMarineWeather(query, units);
      setMarine(data);
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [marineCoords, units, setIsLoading, setError, setMarine]);

  const refreshMarine = useCallback(() => {
    return fetchMarine(marineCoords.lat, marineCoords.lon);
  }, [fetchMarine, marineCoords]);

  return {
    marine,
    fetchMarine,
    refreshMarine,
  };
};
