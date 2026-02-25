import React from 'react';
import { useWeatherContext } from '../../context/WeatherContext';
import { TABS } from '../../utils/constants';
import CurrentWeather from '../weather/CurrentWeather';
import ForecastCard from '../weather/ForecastCard';
import HistoricalWeather from '../weather/HistoricalWeather';
import MarineWeather from '../weather/MarineWeather';
import LocationsView from '../weather/LocationsView';
import LoadingSpinner from '../common/LoadingSpinner';

const MainContent = () => {
  const { activeTab, isLoading } = useWeatherContext();

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex items-center justify-center min-h-[400px]">
          <LoadingSpinner size="large" />
        </div>
      );
    }

    switch (activeTab) {
      case TABS.CURRENT:
        return <CurrentWeather />;
      case TABS.FORECAST:
        return <ForecastCard />;
      case TABS.HISTORICAL:
        return <HistoricalWeather />;
      case TABS.MARINE:
        return <MarineWeather />;
      case TABS.LOCATIONS:
        return <LocationsView />;
      default:
        return <CurrentWeather />;
    }
  };

  return (
    <main className="flex-1 min-w-0">
      <div className="animate-fade-in">
        {renderContent()}
      </div>
    </main>
  );
};

export default MainContent;
