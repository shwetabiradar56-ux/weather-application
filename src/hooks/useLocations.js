import { useState, useCallback, useRef } from 'react';
import { searchLocations } from '../services/weatherApi';
import { useWeatherContext } from '../context/WeatherContext';
import { SEARCH_DEBOUNCE_MS } from '../utils/constants';

export const useLocations = () => {
  const { setIsLoading, setError, setLocationResults } = useWeatherContext();
  const [suggestions, setSuggestions] = useState([]);
  const debounceTimer = useRef(null);

  const searchLocation = useCallback(async (query) => {
    if (!query || query.length < 2) {
      setSuggestions([]);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const data = await searchLocations(query);
      if (data && data.results) {
        setSuggestions(data.results);
        setLocationResults(data.results);
      } else {
        setSuggestions([]);
        setLocationResults([]);
      }
    } catch (err) {
      setError(err.message);
      setSuggestions([]);
    } finally {
      setIsLoading(false);
    }
  }, [setIsLoading, setError, setLocationResults]);

  const debouncedSearch = useCallback((query) => {
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }

    debounceTimer.current = setTimeout(() => {
      searchLocation(query);
    }, SEARCH_DEBOUNCE_MS);
  }, [searchLocation]);

  const clearSuggestions = useCallback(() => {
    setSuggestions([]);
    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current);
    }
  }, []);

  return {
    suggestions,
    searchLocation,
    debouncedSearch,
    clearSuggestions,
  };
};
