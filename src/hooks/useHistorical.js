import { useCallback } from 'react';
import { getHistoricalWeather } from '../services/weatherApi';
import { useWeatherContext } from '../context/WeatherContext';

export const useHistorical = () => {
  const {
    currentLocation,
    units,
    historicalDate,
    setIsLoading,
    setError,
    historical,
    setHistorical,
  } = useWeatherContext();

  const fetchHistorical = useCallback(async (location = currentLocation, date = historicalDate) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const data = await getHistoricalWeather(location, date, units);
      setHistorical(data);
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [currentLocation, units, historicalDate, setIsLoading, setError, setHistorical]);

  const refreshHistorical = useCallback(() => {
    return fetchHistorical(currentLocation, historicalDate);
  }, [fetchHistorical, currentLocation, historicalDate]);

  return {
    historical,
    fetchHistorical,
    refreshHistorical,
  };
};
