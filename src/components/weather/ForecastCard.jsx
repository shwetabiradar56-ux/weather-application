import React, { useEffect } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';
import { useWeatherContext } from '../../context/WeatherContext';
import { useForecast } from '../../hooks/useForecast';
import GlassCard from '../common/GlassCard';
import { 
  formatTemperature, 
  formatForecastDate,
  getWeatherIcon 
} from '../../utils/formatters';
import { FORECAST_DAYS_OPTIONS } from '../../utils/constants';
import * as LucideIcons from 'lucide-react';

const ForecastCard = () => {
  const { 
    forecast, 
    currentLocation, 
    units, 
    forecastDays, 
    setForecastDays 
  } = useWeatherContext();
  const { fetchForecast, refreshForecast } = useForecast();

  useEffect(() => {
    if (!forecast) {
      fetchForecast();
    }
  }, [forecast, fetchForecast]);

  const handleDaysChange = (e) => {
    const days = parseInt(e.target.value, 10);
    setForecastDays(days);
    fetchForecast(currentLocation, days);
  };

  if (!forecast) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-slate-400">Loading forecast data...</p>
      </div>
    );
  }

  const forecastData = forecast?.forecast || {};
  const forecastDaysList = Object.entries(forecastData).map(([date, data]) => ({
    date,
    ...data,
  }));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Weather Forecast</h2>
          <p className="text-slate-400 text-sm">
            {currentLocation} - Next {forecastDays} days
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <select
              value={forecastDays}
              onChange={handleDaysChange}
              className="glass-input pl-10 pr-10 py-2 appearance-none cursor-pointer text-sm"
            >
              {FORECAST_DAYS_OPTIONS.map((days) => (
                <option key={days} value={days} className="bg-slate-900">
                  {days} Days
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>
          
          <button
            onClick={refreshForecast}
            className="glass-button-secondary px-4 py-2 text-sm"
          >
            Refresh
          </button>
        </div>
      </div>

      {/* Forecast Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
        {forecastDaysList.map((day, index) => {
          const conditionText = day.day?.condition?.text || day.condition?.text || 'Sunny';
          const WeatherIcon = LucideIcons[getWeatherIcon(conditionText)] || LucideIcons.Cloud;
          
          return (
            <GlassCard 
              key={day.date} 
              padding="small" 
              className="text-center hoverable animate-fade-in"
              style={{ animationDelay: `${index * 50}ms` }}
            >
              <p className="text-sm text-slate-400 mb-2">
                {formatForecastDate(day.date)}
              </p>
              
              <div className="flex justify-center mb-3">
                <WeatherIcon className="w-10 h-10 text-cyan-400" />
              </div>
              
              <p className="text-lg font-semibold text-white mb-1">
                {formatTemperature(day.avgtemp, units)}
              </p>
              
              <p className="text-xs text-slate-400 capitalize mb-2">
                {conditionText}
              </p>
              
              <div className="flex items-center justify-center gap-2 text-xs text-slate-500">
                <span className="text-cyan-400">
                  H: {formatTemperature(day.maxtemp, units)}
                </span>
                <span>|</span>
                <span className="text-violet-400">
                  L: {formatTemperature(day.mintemp, units)}
                </span>
              </div>
              
              {(day.day?.daily_chance_of_rain > 0 || day.daily_chance_of_rain > 0) && (
                <p className="text-xs text-cyan-400 mt-2">
                  {day.day?.daily_chance_of_rain || day.daily_chance_of_rain || 0}% rain
                </p>
              )}
            </GlassCard>
          );
        })}
      </div>

      {/* Summary Stats */}
      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-4">Forecast Summary</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="text-center p-4 glass rounded-xl">
            <p className="text-2xl font-bold text-cyan-400">
              {formatTemperature(
                Math.max(...forecastDaysList.map(d => d.maxtemp || 0)),
                units
              )}
            </p>
            <p className="text-sm text-slate-400">Highest Temp</p>
          </div>
          <div className="text-center p-4 glass rounded-xl">
            <p className="text-2xl font-bold text-violet-400">
              {formatTemperature(
                Math.min(...forecastDaysList.map(d => d.mintemp || 100)),
                units
              )}
            </p>
            <p className="text-sm text-slate-400">Lowest Temp</p>
          </div>
          <div className="text-center p-4 glass rounded-xl">
            <p className="text-2xl font-bold text-emerald-400">
              {Math.round(
                forecastDaysList.reduce((acc, d) => acc + (d.day?.daily_chance_of_rain || d.daily_chance_of_rain || 0), 0) / forecastDaysList.length
              )}%
            </p>
            <p className="text-sm text-slate-400">Avg Rain Chance</p>
          </div>
          <div className="text-center p-4 glass rounded-xl">
            <p className="text-2xl font-bold text-amber-400">
              {Math.round(
                forecastDaysList.reduce((acc, d) => acc + (d.day?.uv || d.uv || 0), 0) / forecastDaysList.length
              )}
            </p>
            <p className="text-sm text-slate-400">Avg UV Index</p>
          </div>
        </div>
      </GlassCard>
    </div>
  );
};

export default ForecastCard;
