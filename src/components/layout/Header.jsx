import React from 'react';
import { Cloud, Settings } from 'lucide-react';
import SearchBar from '../common/SearchBar';
import { useWeatherContext } from '../../context/WeatherContext';
import { UNITS, UNIT_LABELS } from '../../utils/constants';

const Header = ({ onSearch }) => {
  const { units, setUnits } = useWeatherContext();

  const toggleUnits = () => {
    const unitValues = [UNITS.METRIC, UNITS.FAHRENHEIT];
    const currentIndex = unitValues.indexOf(units);
    const nextIndex = (currentIndex + 1) % unitValues.length;
    setUnits(unitValues[nextIndex]);
  };

  return (
    <header className="sticky top-0 z-40 glass border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3 flex-shrink-0">
            <div className="w-10 h-10 rounded-xl glass-button flex items-center justify-center">
              <Cloud className="w-6 h-6 text-white" />
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-bold text-white">Weather<span className="text-gradient">Pro</span></h1>
              <p className="text-xs text-slate-400">SaaS Weather Platform</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="flex-1 max-w-xl">
            <SearchBar onSearch={onSearch} compact />
          </div>

          {/* Unit Toggle */}
          <button
            onClick={toggleUnits}
            className="glass-button-secondary px-4 py-2 flex items-center gap-2 text-sm"
          >
            <Settings className="w-4 h-4" />
            <span className="hidden sm:inline">
              {UNIT_LABELS[units].temperature}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;
