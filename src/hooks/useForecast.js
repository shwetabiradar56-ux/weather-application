import { useCallback } from 'react';
import { getForecast } from '../services/weatherApi';
import { useWeatherContext } from '../context/WeatherContext';

export const useForecast = () => {
  const {
    currentLocation,
    units,
    forecastDays,
    setIsLoading,
    setError,
    forecast,
    setForecast,
  } = useWeatherContext();

  const fetchForecast = useCallback(async (location = currentLocation, days = forecastDays) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const data = await getForecast(location, days, units);
      setForecast(data);
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [currentLocation, units, forecastDays, setIsLoading, setError, setForecast]);

  const refreshForecast = useCallback(() => {
    return fetchForecast(currentLocation, forecastDays);
  }, [fetchForecast, currentLocation, forecastDays]);

  return {
    forecast,
    fetchForecast,
    refreshForecast,
  };
};
