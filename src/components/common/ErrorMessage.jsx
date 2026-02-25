import React from 'react';
import { AlertCircle, X } from 'lucide-react';
import { useWeatherContext } from '../../context/WeatherContext';

const ErrorMessage = () => {
  const { error, clearError } = useWeatherContext();

  if (!error) return null;

  return (
    <div className="fixed top-4 right-4 z-50 animate-fade-in">
      <div className="glass-card bg-rose-500/10 border-rose-500/30 p-4 flex items-start gap-3 max-w-md">
        <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0 mt-0.5" />
        <div className="flex-1">
          <p className="text-white text-sm font-medium">Error</p>
          <p className="text-slate-300 text-sm mt-1">{error}</p>
        </div>
        <button
          onClick={clearError}
          className="text-slate-400 hover:text-white transition-colors flex-shrink-0"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};

export default ErrorMessage;
