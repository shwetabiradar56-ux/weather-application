import React from 'react';
import { MapPin, Heart, Trash2, Search, Navigation } from 'lucide-react';
import { useWeatherContext } from '../../context/WeatherContext';
import { useLocations } from '../../hooks/useLocations';
import GlassCard from '../common/GlassCard';
import SearchBar from '../common/SearchBar';
import { useWeather } from '../../hooks/useWeather';
import { TABS } from '../../utils/constants';

const LocationsView = () => {
  const { 
    savedLocations, 
    removeSavedLocation, 
    setCurrentLocation, 
    setActiveTab,
    searchHistory,
    clearSearchHistory 
  } = useWeatherContext();
  const { suggestions, clearSuggestions } = useLocations();
  const { fetchCurrentWeather } = useWeather();

  const handleLocationSelect = (location) => {
    setCurrentLocation(location);
    fetchCurrentWeather(location);
    setActiveTab(TABS.CURRENT);
    clearSuggestions();
  };

  const popularLocations = [
    'London, UK',
    'New York, USA',
    'Tokyo, Japan',
    'Paris, France',
    'Sydney, Australia',
    'Dubai, UAE',
    'Singapore',
    'Mumbai, India',
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">Locations</h2>
        <p className="text-slate-400 text-sm">
          Search, save, and manage your favorite locations
        </p>
      </div>

      {/* Search Section */}
      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-4">Search Location</h3>
        <SearchBar onSearch={handleLocationSelect} />
        
        {/* Search Suggestions */}
        {suggestions.length > 0 && (
          <div className="mt-4 space-y-2">
            <p className="text-xs text-slate-400 uppercase tracking-wider">Suggestions</p>
            <div className="grid sm:grid-cols-2 gap-2">
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleLocationSelect(suggestion.name)}
                  className="flex items-center gap-3 p-3 glass rounded-lg hover:bg-white/5 transition-colors text-left"
                >
                  <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-white text-sm font-medium truncate">{suggestion.name}</p>
                    <p className="text-slate-400 text-xs truncate">
                      {suggestion.region && `${suggestion.region}, `}{suggestion.country}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}
      </GlassCard>

      {/* Saved Locations */}
      {savedLocations.length > 0 && (
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Saved Locations</h3>
            <span className="text-sm text-slate-400">{savedLocations.length} saved</span>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {savedLocations.map((location, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-3 glass rounded-lg group"
              >
                <button
                  onClick={() => handleLocationSelect(location)}
                  className="flex items-center gap-3 flex-1 text-left"
                >
                  <Heart className="w-4 h-4 text-rose-400 fill-rose-400" />
                  <span className="text-white text-sm truncate">{location}</span>
                </button>
                <button
                  onClick={() => removeSavedLocation(location)}
                  className="p-1.5 text-slate-400 hover:text-rose-400 transition-colors opacity-0 group-hover:opacity-100"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Search History */}
      {searchHistory.length > 0 && (
        <GlassCard>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Recent Searches</h3>
            <button
              onClick={clearSearchHistory}
              className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              Clear All
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {searchHistory.map((location, index) => (
              <button
                key={index}
                onClick={() => handleLocationSelect(location)}
                className="flex items-center gap-2 px-3 py-2 glass rounded-lg hover:bg-white/5 transition-colors"
              >
                <Search className="w-3 h-3 text-slate-400" />
                <span className="text-slate-300 text-sm">{location}</span>
              </button>
            ))}
          </div>
        </GlassCard>
      )}

      {/* Popular Locations */}
      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-4">Popular Locations</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {popularLocations.map((location, index) => (
            <button
              key={index}
              onClick={() => handleLocationSelect(location)}
              className="p-4 glass rounded-xl hover:bg-white/5 transition-all duration-200 text-center group"
            >
              <Navigation className="w-6 h-6 text-cyan-400 mx-auto mb-2 group-hover:scale-110 transition-transform" />
              <span className="text-white text-sm">{location.split(',')[0]}</span>
            </button>
          ))}
        </div>
      </GlassCard>
    </div>
  );
};

export default LocationsView;
