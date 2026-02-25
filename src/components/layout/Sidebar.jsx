import React from 'react';
import { 
  Sun, 
  CalendarDays, 
  History, 
  Waves, 
  MapPin,
  Heart
} from 'lucide-react';
import { useWeatherContext } from '../../context/WeatherContext';
import { TABS, TAB_LABELS } from '../../utils/constants';

const Sidebar = () => {
  const { activeTab, setActiveTab, savedLocations, currentLocation, setCurrentLocation } = useWeatherContext();

  const navItems = [
    { id: TABS.CURRENT, icon: Sun, label: TAB_LABELS[TABS.CURRENT] },
    { id: TABS.FORECAST, icon: CalendarDays, label: TAB_LABELS[TABS.FORECAST] },
    { id: TABS.HISTORICAL, icon: History, label: TAB_LABELS[TABS.HISTORICAL] },
    { id: TABS.MARINE, icon: Waves, label: TAB_LABELS[TABS.MARINE] },
    { id: TABS.LOCATIONS, icon: MapPin, label: TAB_LABELS[TABS.LOCATIONS] },
  ];

  const handleLocationClick = (location) => {
    setCurrentLocation(location);
    setActiveTab(TABS.CURRENT);
  };

  return (
    <aside className="hidden lg:block w-64 flex-shrink-0">
      <div className="sticky top-20 space-y-6">
        {/* Navigation */}
        <nav className="glass-card p-3">
          <p className="text-xs text-slate-400 uppercase tracking-wider px-3 py-2 mb-1">Navigation</p>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`
                  w-full flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200
                  ${isActive 
                    ? 'bg-gradient-to-r from-cyan-500/20 to-violet-500/20 border border-cyan-500/30' 
                    : 'hover:bg-white/5'
                  }
                `}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-cyan-400' : 'text-slate-400'}`} />
                <span className={`text-sm font-medium ${isActive ? 'text-white' : 'text-slate-300'}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </nav>

        {/* Saved Locations */}
        {savedLocations.length > 0 && (
          <div className="glass-card p-3">
            <p className="text-xs text-slate-400 uppercase tracking-wider px-3 py-2 mb-1">Saved Locations</p>
            {savedLocations.map((location, index) => (
              <button
                key={index}
                onClick={() => handleLocationClick(location)}
                className={`
                  w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-colors
                  ${currentLocation === location ? 'bg-white/10' : 'hover:bg-white/5'}
                `}
              >
                <Heart className={`w-4 h-4 ${currentLocation === location ? 'text-rose-400 fill-rose-400' : 'text-slate-400'}`} />
                <span className={`text-sm truncate ${currentLocation === location ? 'text-white' : 'text-slate-300'}`}>
                  {location}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
