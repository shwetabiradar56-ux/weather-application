import React from 'react';
import { WeatherProvider } from './context/WeatherContext';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import MainContent from './components/layout/MainContent';
import ErrorMessage from './components/common/ErrorMessage';
import { useWeather } from './hooks/useWeather';

// Mobile Navigation Component
import { useWeatherContext } from './context/WeatherContext';
import { TABS, TAB_LABELS } from './utils/constants';
import { Sun, CalendarDays, History, Waves, MapPin } from 'lucide-react';

const MobileNav = () => {
  const { activeTab, setActiveTab } = useWeatherContext();

  const navItems = [
    { id: TABS.CURRENT, icon: Sun },
    { id: TABS.FORECAST, icon: CalendarDays },
    { id: TABS.HISTORICAL, icon: History },
    { id: TABS.MARINE, icon: Waves },
    { id: TABS.LOCATIONS, icon: MapPin },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 glass border-t border-white/10">
      <div className="flex items-center justify-around py-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                isActive ? 'text-cyan-400' : 'text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[10px]">{TAB_LABELS[item.id].split(' ')[0]}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

const AppContent = () => {
  const { fetchCurrentWeather } = useWeather();

  const handleSearch = (location) => {
    fetchCurrentWeather(location);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onSearch={handleSearch} />
      <ErrorMessage />
      
      <div className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex gap-6">
          <Sidebar />
          <MainContent />
        </div>
      </div>
      
      <MobileNav />
      
      {/* Bottom padding for mobile nav */}
      <div className="lg:hidden h-16" />
    </div>
  );
};

function App() {
  return (
    <WeatherProvider>
      <AppContent />
    </WeatherProvider>
  );
}

export default App;
