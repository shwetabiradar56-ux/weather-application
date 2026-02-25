import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { UNITS, STORAGE_KEYS, TABS } from '../utils/constants';

const WeatherContext = createContext();

export const useWeatherContext = () => {
  const context = useContext(WeatherContext);
  if (!context) {
    throw new Error('useWeatherContext must be used within a WeatherProvider');
  }
  return context;
};

export const WeatherProvider = ({ children }) => {
  // Active tab state
  const [activeTab, setActiveTab] = useState(TABS.CURRENT);
  
  // Search and location state
  const [searchQuery, setSearchQuery] = useState('');
  const [currentLocation, setCurrentLocation] = useState('New York');
  
  // Unit preference
  const [units, setUnits] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.UNIT_PREFERENCE);
    return saved || UNITS.METRIC;
  });
  
  // Search history
  const [searchHistory, setSearchHistory] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SEARCH_HISTORY);
    return saved ? JSON.parse(saved) : [];
  });
  
  // Saved locations
  const [savedLocations, setSavedLocations] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SAVED_LOCATIONS);
    return saved ? JSON.parse(saved) : [];
  });
  
  // Loading and error states
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Weather data states
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [historical, setHistorical] = useState(null);
  const [marine, setMarine] = useState(null);
  const [locationResults, setLocationResults] = useState([]);
  
  // Forecast days preference
  const [forecastDays, setForecastDays] = useState(7);
  
  // Historical date
  const [historicalDate, setHistoricalDate] = useState(() => {
    const date = new Date();
    date.setDate(date.getDate() - 1);
    return date.toISOString().split('T')[0];
  });
  
  // Marine coordinates
  const [marineCoords, setMarineCoords] = useState({ lat: 40.7128, lon: -74.0060 });

  // Persist unit preference
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.UNIT_PREFERENCE, units);
  }, [units]);

  // Persist search history
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SEARCH_HISTORY, JSON.stringify(searchHistory));
  }, [searchHistory]);

  // Persist saved locations
  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SAVED_LOCATIONS, JSON.stringify(savedLocations));
  }, [savedLocations]);

  // Add to search history
  const addToSearchHistory = useCallback((location) => {
    setSearchHistory((prev) => {
      const filtered = prev.filter((item) => item.toLowerCase() !== location.toLowerCase());
      return [location, ...filtered].slice(0, 10);
    });
  }, []);

  // Clear search history
  const clearSearchHistory = useCallback(() => {
    setSearchHistory([]);
  }, []);

  // Save location
  const saveLocation = useCallback((location) => {
    setSavedLocations((prev) => {
      if (prev.includes(location)) return prev;
      return [...prev, location].slice(0, 5);
    });
  }, []);

  // Remove saved location
  const removeSavedLocation = useCallback((location) => {
    setSavedLocations((prev) => prev.filter((item) => item !== location));
  }, []);

  // Clear error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value = {
    // Tab state
    activeTab,
    setActiveTab,
    
    // Search and location
    searchQuery,
    setSearchQuery,
    currentLocation,
    setCurrentLocation,
    
    // Units
    units,
    setUnits,
    
    // History and saved
    searchHistory,
    addToSearchHistory,
    clearSearchHistory,
    savedLocations,
    saveLocation,
    removeSavedLocation,
    
    // Loading and error
    isLoading,
    setIsLoading,
    error,
    setError,
    clearError,
    
    // Weather data
    currentWeather,
    setCurrentWeather,
    forecast,
    setForecast,
    historical,
    setHistorical,
    marine,
    setMarine,
    locationResults,
    setLocationResults,
    
    // Forecast settings
    forecastDays,
    setForecastDays,
    
    // Historical settings
    historicalDate,
    setHistoricalDate,
    
    // Marine settings
    marineCoords,
    setMarineCoords,
  };

  return (
    <WeatherContext.Provider value={value}>
      {children}
    </WeatherContext.Provider>
  );
};
