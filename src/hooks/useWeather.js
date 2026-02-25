import { useCallback } from 'react';
import { getCurrentWeather } from '../services/weatherApi';
import { useWeatherContext } from '../context/WeatherContext';

export const useWeather = () => {
  const {
    currentLocation,
    setCurrentLocation,
    units,
    setIsLoading,
    setError,
    currentWeather,
    setCurrentWeather,
    addToSearchHistory,
  } = useWeatherContext();

  const fetchCurrentWeather = useCallback(async (location = currentLocation) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const data = await getCurrentWeather(location, units);
      setCurrentWeather(data);
      setCurrentLocation(location);
      addToSearchHistory(location);
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [currentLocation, units, setIsLoading, setError, setCurrentWeather, setCurrentLocation, addToSearchHistory]);

  const refreshWeather = useCallback(() => {
    return fetchCurrentWeather(currentLocation);
  }, [fetchCurrentWeather, currentLocation]);

  return {
    currentWeather,
    fetchCurrentWeather,
    refreshWeather,
  };
};
