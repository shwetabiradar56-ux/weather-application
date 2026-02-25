import React, { useState, useRef, useEffect } from 'react';
import { Search, MapPin, Clock, X } from 'lucide-react';
import { useWeatherContext } from '../../context/WeatherContext';
import { useLocations } from '../../hooks/useLocations';

const SearchBar = ({ onSearch, compact = false }) => {
  const { searchQuery, setSearchQuery, searchHistory, clearSearchHistory } = useWeatherContext();
  const { suggestions, debouncedSearch, clearSuggestions } = useLocations();
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsFocused(false);
        clearSuggestions();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [clearSuggestions]);

  const handleInputChange = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    debouncedSearch(value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
      setIsFocused(false);
      clearSuggestions();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    const locationName = suggestion.name || suggestion;
    setSearchQuery(locationName);
    onSearch(locationName);
    setIsFocused(false);
    clearSuggestions();
  };

  const handleHistoryClick = (location) => {
    setSearchQuery(location);
    onSearch(location);
    setIsFocused(false);
    clearSuggestions();
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-xl">
      <form onSubmit={handleSubmit} className="relative">
        <div className={`
          glass-input flex items-center gap-3
          ${compact ? 'px-3 py-2' : 'px-4 py-3'}
          ${isFocused ? 'border-cyan-500/50 shadow-lg shadow-cyan-500/10' : ''}
        `}>
          <Search className={`text-slate-400 flex-shrink-0 ${compact ? 'w-4 h-4' : 'w-5 h-5'}`} />
          <input
            ref={inputRef}
            type="text"
            value={searchQuery}
            onChange={handleInputChange}
            onFocus={() => setIsFocused(true)}
            placeholder="Search for a city, region, or coordinates..."
            className={`
              bg-transparent border-none outline-none w-full
              text-white placeholder-slate-400
              ${compact ? 'text-sm' : 'text-base'}
            `}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                inputRef.current?.focus();
              }}
              className="text-slate-400 hover:text-white transition-colors"
            >
              <X className={compact ? 'w-4 h-4' : 'w-5 h-5'} />
            </button>
          )}
          <button
            type="submit"
            className={`
              glass-button flex-shrink-0
              ${compact ? 'px-3 py-1 text-xs' : 'px-4 py-2 text-sm'}
            `}
          >
            Search
          </button>
        </div>
      </form>

      {/* Dropdown for suggestions and history */}
      {isFocused && (suggestions.length > 0 || searchHistory.length > 0) && (
        <div className="absolute top-full left-0 right-0 mt-2 glass-card p-2 z-50 max-h-80 overflow-y-auto">
          {/* Suggestions from API */}
          {suggestions.length > 0 && (
            <div className="mb-3">
              <p className="text-xs text-slate-400 uppercase tracking-wider px-3 py-2">Suggestions</p>
              {suggestions.map((suggestion, index) => (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors text-left"
                >
                  <MapPin className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-sm font-medium truncate">
                      {suggestion.name}
                    </p>
                    <p className="text-slate-400 text-xs truncate">
                      {suggestion.region && `${suggestion.region}, `}{suggestion.country}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Search History */}
          {searchHistory.length > 0 && (
            <div>
              <div className="flex items-center justify-between px-3 py-2">
                <p className="text-xs text-slate-400 uppercase tracking-wider">Recent Searches</p>
                <button
                  onClick={clearSearchHistory}
                  className="text-xs text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  Clear
                </button>
              </div>
              {searchHistory.map((location, index) => (
                <button
                  key={index}
                  onClick={() => handleHistoryClick(location)}
                  className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition-colors text-left"
                >
                  <Clock className="w-4 h-4 text-slate-400 flex-shrink-0" />
                  <span className="text-slate-300 text-sm">{location}</span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default SearchBar;
