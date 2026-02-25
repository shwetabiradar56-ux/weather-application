import React, { useEffect } from 'react';
import { Calendar, History, RefreshCw } from 'lucide-react';
import { useWeatherContext } from '../../context/WeatherContext';
import { useHistorical } from '../../hooks/useHistorical';
import GlassCard from '../common/GlassCard';
import { 
  formatTemperature, 
  formatWindSpeed, 
  formatPressure, 
  formatHumidity,
  formatDate,
  getWeatherIcon 
} from '../../utils/formatters';
import * as LucideIcons from 'lucide-react';

const HistoricalWeather = () => {
  const { 
    historical, 
    currentLocation, 
    units, 
    historicalDate, 
    setHistoricalDate 
  } = useWeatherContext();
  const { fetchHistorical, refreshHistorical } = useHistorical();

  useEffect(() => {
    if (!historical) {
      fetchHistorical();
    }
  }, [historical, fetchHistorical]);

  const handleDateChange = (e) => {
    const date = e.target.value;
    setHistoricalDate(date);
    fetchHistorical(currentLocation, date);
  };

  // Get max date (yesterday)
  const getMaxDate = () => {
    const date = new Date();
    date.setDate(date.getDate() - 1);
    return date.toISOString().split('T')[0];
  };

  // Get min date (1 year ago)
  const getMinDate = () => {
    const date = new Date();
    date.setFullYear(date.getFullYear() - 1);
    return date.toISOString().split('T')[0];
  };

  if (!historical) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-slate-400">Loading historical data...</p>
      </div>
    );
  }

  const historicalData = historical?.historical?.[historicalDate];
  const weatherDesc = historicalData?.weather?.descriptions?.[0] || historicalData?.condition?.text || 'Partly cloudy';
  const WeatherIcon = LucideIcons[getWeatherIcon(weatherDesc)] || LucideIcons.Cloud;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Historical Weather</h2>
          <p className="text-slate-400 text-sm">
            View past weather data for {currentLocation}
          </p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="date"
              value={historicalDate}
              onChange={handleDateChange}
              min={getMinDate()}
              max={getMaxDate()}
              className="glass-input pl-10 pr-4 py-2 text-sm"
            />
          </div>
          
          <button
            onClick={refreshHistorical}
            className="glass-button-secondary p-2"
          >
            <RefreshCw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {historicalData ? (
        <>
          {/* Main Historical Data Card */}
          <GlassCard className="relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-violet-500/20 to-cyan-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative grid md:grid-cols-2 gap-8 items-center">
              {/* Date and Temperature */}
              <div className="text-center md:text-left">
                <div className="flex items-center gap-2 text-slate-400 mb-2">
                  <History className="w-4 h-4" />
                  <span className="text-sm">Historical Data</span>
                </div>
                <p className="text-lg text-slate-300 mb-4">
                  {formatDate(historicalDate, 'EEEE, MMMM do, yyyy')}
                </p>
                
                <div className="flex items-center justify-center md:justify-start gap-4">
                  <WeatherIcon className="w-16 h-16 text-violet-400" />
                  <div>
                    <p className="text-5xl font-bold text-white">
                      {formatTemperature(historicalData?.avgtemp || historicalData?.temperature, units)}
                    </p>
                    <p className="text-lg text-slate-300 capitalize">
                      {historicalData?.weather?.descriptions?.[0] || historicalData?.condition?.text || 'Clear'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="glass p-4 rounded-xl">
                  <p className="text-3xl font-semibold text-white">
                    {formatTemperature(historicalData?.maxtemp, units)}
                  </p>
                  <p className="text-sm text-slate-400">High</p>
                </div>
                <div className="glass p-4 rounded-xl">
                  <p className="text-3xl font-semibold text-white">
                    {formatTemperature(historicalData?.mintemp, units)}
                  </p>
                  <p className="text-sm text-slate-400">Low</p>
                </div>
                <div className="glass p-4 rounded-xl">
                  <p className="text-3xl font-semibold text-white">
                    {formatTemperature(historicalData?.avgtemp, units)}
                  </p>
                  <p className="text-sm text-slate-400">Average</p>
                </div>
                <div className="glass p-4 rounded-xl">
                  <p className="text-3xl font-semibold text-white">
                    {historicalData?.precip || 0}mm
                  </p>
                  <p className="text-sm text-slate-400">Precipitation</p>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Detailed Metrics */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <GlassCard padding="small" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center">
                <LucideIcons.Droplets className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <p className="text-white font-medium">{formatHumidity(historicalData?.avghumidity || historicalData?.humidity || 60)}</p>
                <p className="text-xs text-slate-400">Humidity</p>
              </div>
            </GlassCard>

            <GlassCard padding="small" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center">
                <LucideIcons.Wind className="w-5 h-5 text-violet-400" />
              </div>
              <div>
                <p className="text-white font-medium">{formatWindSpeed(historicalData?.maxwind || historicalData?.wind_speed || 18, units)}</p>
                <p className="text-xs text-slate-400">Wind Speed</p>
              </div>
            </GlassCard>

            <GlassCard padding="small" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/20 flex items-center justify-center">
                <LucideIcons.Gauge className="w-5 h-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-white font-medium">{formatPressure(historicalData?.pressure || 1015)}</p>
                <p className="text-xs text-slate-400">Pressure</p>
              </div>
            </GlassCard>

            <GlassCard padding="small" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/20 flex items-center justify-center">
                <LucideIcons.Umbrella className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-white font-medium">{historicalData?.totalprecip || historicalData?.rain || 0}mm</p>
                <p className="text-xs text-slate-400">Precipitation</p>
              </div>
            </GlassCard>
          </div>

          {/* Hourly Data Summary */}
          {historicalData?.hourly && (
            <GlassCard>
              <h3 className="text-lg font-semibold text-white mb-4">Hourly Breakdown</h3>
              <div className="overflow-x-auto">
                <div className="flex gap-3 pb-2 min-w-max">
                  {historicalData.hourly.slice(0, 8).map((hour, index) => (
                    <div key={index} className="glass p-3 rounded-xl text-center min-w-[80px]">
                      <p className="text-xs text-slate-400 mb-1">
                        {hour.time?.slice(0, 2) || index * 3}:00
                      </p>
                      <p className="text-lg font-semibold text-white">
                        {formatTemperature(hour.temperature, units)}
                      </p>
                      <p className="text-xs text-cyan-400">
                        {formatWindSpeed(hour.wind_speed, units)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          )}
        </>
      ) : (
        <GlassCard className="text-center py-12">
          <History className="w-16 h-16 text-slate-500 mx-auto mb-4" />
          <p className="text-slate-400">No historical data available for this date.</p>
          <p className="text-slate-500 text-sm mt-2">Try selecting a different date.</p>
        </GlassCard>
      )}
    </div>
  );
};

export default HistoricalWeather;
