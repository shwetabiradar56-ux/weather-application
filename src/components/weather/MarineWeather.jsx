import React, { useEffect, useState } from 'react';
import { Waves, MapPin, RefreshCw, Navigation, Thermometer, Wind } from 'lucide-react';
import { useWeatherContext } from '../../context/WeatherContext';
import { useMarine } from '../../hooks/useMarine';
import GlassCard from '../common/GlassCard';
import { formatTemperature, formatCoordinates } from '../../utils/formatters';

const MarineWeather = () => {
  const { 
    marine, 
    units, 
    marineCoords, 
    setMarineCoords 
  } = useWeatherContext();
  const { fetchMarine, refreshMarine } = useMarine();
  const [lat, setLat] = useState(marineCoords.lat.toString());
  const [lon, setLon] = useState(marineCoords.lon.toString());

  useEffect(() => {
    if (!marine) {
      fetchMarine();
    }
  }, [marine, fetchMarine]);

  const handleCoordinatesSubmit = (e) => {
    e.preventDefault();
    const newLat = parseFloat(lat);
    const newLon = parseFloat(lon);
    
    if (!isNaN(newLat) && !isNaN(newLon)) {
      setMarineCoords({ lat: newLat, lon: newLon });
      fetchMarine(newLat, newLon);
    }
  };

  const getWaveQuality = (height) => {
    if (height < 0.5) return { label: 'Calm', color: 'text-emerald-400' };
    if (height < 1.5) return { label: 'Moderate', color: 'text-cyan-400' };
    if (height < 3) return { label: 'Rough', color: 'text-amber-400' };
    return { label: 'Very Rough', color: 'text-rose-400' };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">Marine Weather</h2>
          <p className="text-slate-400 text-sm">
            Ocean conditions and marine forecasts
          </p>
        </div>
        
        <button
          onClick={refreshMarine}
          className="glass-button-secondary px-4 py-2 text-sm flex items-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          Refresh
        </button>
      </div>

      {/* Coordinates Input */}
      <GlassCard>
        <form onSubmit={handleCoordinatesSubmit} className="flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <label className="block text-sm text-slate-400 mb-2">Latitude</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="number"
                step="any"
                value={lat}
                onChange={(e) => setLat(e.target.value)}
                placeholder="Enter latitude"
                className="glass-input w-full pl-10 pr-4 py-2"
              />
            </div>
          </div>
          <div className="flex-1">
            <label className="block text-sm text-slate-400 mb-2">Longitude</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="number"
                step="any"
                value={lon}
                onChange={(e) => setLon(e.target.value)}
                placeholder="Enter longitude"
                className="glass-input w-full pl-10 pr-4 py-2"
              />
            </div>
          </div>
          <div className="flex items-end">
            <button type="submit" className="glass-button px-6 py-2 w-full sm:w-auto">
              Get Marine Data
            </button>
          </div>
        </form>
      </GlassCard>

      {marine ? (
        <>
          {/* Location Info */}
          <div className="flex items-center gap-2 text-slate-400">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">
              {formatCoordinates(marineCoords.lat, marineCoords.lon)}
            </span>
          </div>

          {/* Marine Data Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Wave Height */}
            <GlassCard className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                    <Waves className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-white">
                      {marine?.marine?.wave_height || '--'} m
                    </p>
                    <p className="text-sm text-slate-400">Wave Height</p>
                  </div>
                </div>
                {marine?.marine?.wave_height && (
                  <p className={`text-sm font-medium ${getWaveQuality(marine.marine.wave_height).color}`}>
                    {getWaveQuality(marine.marine.wave_height).label}
                  </p>
                )}
              </div>
            </GlassCard>

            {/* Wave Period */}
            <GlassCard className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-violet-500/20 flex items-center justify-center">
                    <Navigation className="w-6 h-6 text-violet-400" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-white">
                      {marine?.marine?.wave_period || '--'} s
                    </p>
                    <p className="text-sm text-slate-400">Wave Period</p>
                  </div>
                </div>
                <p className="text-sm text-slate-500">
                  Time between waves
                </p>
              </div>
            </GlassCard>

            {/* Wave Direction */}
            <GlassCard className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                    <Navigation 
                      className="w-6 h-6 text-emerald-400" 
                      style={{ 
                        transform: `rotate(${marine?.marine?.wave_direction || 0}deg)` 
                      }}
                    />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-white">
                      {marine?.marine?.wave_direction || '--'}°
                    </p>
                    <p className="text-sm text-slate-400">Wave Direction</p>
                  </div>
                </div>
                <p className="text-sm text-slate-500">
                  Direction waves are coming from
                </p>
              </div>
            </GlassCard>

            {/* Sea Temperature */}
            <GlassCard className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
                    <Thermometer className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-white">
                      {formatTemperature(marine?.marine?.sea_temperature, units)}
                    </p>
                    <p className="text-sm text-slate-400">Sea Temperature</p>
                  </div>
                </div>
                <p className="text-sm text-slate-500">
                  Surface water temperature
                </p>
              </div>
            </GlassCard>

            {/* Wind Speed */}
            <GlassCard className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-rose-500/20 flex items-center justify-center">
                    <Wind className="w-6 h-6 text-rose-400" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-white">
                      {marine?.marine?.wind_speed || '--'} knots
                    </p>
                    <p className="text-sm text-slate-400">Wind Speed</p>
                  </div>
                </div>
                <p className="text-sm text-slate-500">
                  Surface wind speed
                </p>
              </div>
            </GlassCard>

            {/* Wind Direction */}
            <GlassCard className="relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 flex items-center justify-center">
                    <Navigation 
                      className="w-6 h-6 text-cyan-400" 
                      style={{ 
                        transform: `rotate(${(marine?.marine?.wind_direction || 0) + 180}deg)` 
                      }}
                    />
                  </div>
                  <div>
                    <p className="text-3xl font-bold text-white">
                      {marine?.marine?.wind_direction || '--'}°
                    </p>
                    <p className="text-sm text-slate-400">Wind Direction</p>
                  </div>
                </div>
                <p className="text-sm text-slate-500">
                  Direction wind is coming from
                </p>
              </div>
            </GlassCard>
          </div>

          {/* Marine Advisory */}
          <GlassCard className="bg-gradient-to-r from-cyan-500/10 to-violet-500/10">
            <h3 className="text-lg font-semibold text-white mb-2">Marine Advisory</h3>
            <p className="text-slate-300 text-sm">
              {marine?.marine?.wave_height > 3 
                ? 'High waves expected. Small craft advisory in effect. Mariners should exercise extreme caution.'
                : marine?.marine?.wave_height > 1.5
                ? 'Moderate wave conditions. Small craft should exercise caution.'
                : 'Calm sea conditions. Safe for all marine activities.'}
            </p>
          </GlassCard>
        </>
      ) : (
        <GlassCard className="text-center py-12">
          <Waves className="w-16 h-16 text-slate-500 mx-auto mb-4" />
          <p className="text-slate-400">Enter coordinates to view marine weather data.</p>
          <p className="text-slate-500 text-sm mt-2">
            Marine data includes wave height, period, direction, and sea temperature.
          </p>
        </GlassCard>
      )}
    </div>
  );
};

export default MarineWeather;
