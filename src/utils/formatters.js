import { format, parseISO } from 'date-fns';
import { WEATHER_ICONS, UNIT_LABELS } from './constants';

// Get weather icon based on description
export const getWeatherIcon = (description) => {
  if (!description) return WEATHER_ICONS.default;
  const normalizedDesc = description.toLowerCase().trim();
  return WEATHER_ICONS[normalizedDesc] || WEATHER_ICONS.default;
};

// Format temperature with unit
export const formatTemperature = (temp, unit = 'm') => {
  if (temp === null || temp === undefined) return '--';
  const label = UNIT_LABELS[unit]?.temperature || '°C';
  return `${Math.round(temp)}${label}`;
};

// Format wind speed with unit
export const formatWindSpeed = (speed, unit = 'm') => {
  if (speed === null || speed === undefined) return '--';
  const label = UNIT_LABELS[unit]?.speed || 'km/h';
  return `${Math.round(speed)} ${label}`;
};

// Format pressure with unit
export const formatPressure = (pressure) => {
  if (pressure === null || pressure === undefined) return '--';
  return `${pressure} mb`;
};

// Format humidity
export const formatHumidity = (humidity) => {
  if (humidity === null || humidity === undefined) return '--';
  return `${humidity}%`;
};

// Format visibility with unit
export const formatVisibility = (visibility, unit = 'm') => {
  if (visibility === null || visibility === undefined) return '--';
  const label = UNIT_LABELS[unit]?.visibility || 'km';
  return `${visibility} ${label}`;
};

// Format precipitation with unit
export const formatPrecipitation = (precip, unit = 'm') => {
  if (precip === null || precip === undefined || precip === 0) return '0';
  const label = UNIT_LABELS[unit]?.precipitation || 'mm';
  return `${precip} ${label}`;
};

// Format date
export const formatDate = (dateString, formatStr = 'EEEE, MMMM do, yyyy') => {
  if (!dateString) return '--';
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : new Date(dateString);
    return format(date, formatStr);
  } catch {
    return dateString;
  }
};

// Format time
export const formatTime = (timeString) => {
  if (!timeString) return '--';
  try {
    // Handle various time formats
    const time = timeString.includes(':') ? timeString : `${timeString}:00`;
    const [hours, minutes] = time.split(':');
    const date = new Date();
    date.setHours(parseInt(hours, 10), parseInt(minutes, 10));
    return format(date, 'h:mm a');
  } catch {
    return timeString;
  }
};

// Format day name
export const formatDayName = (dateString) => {
  if (!dateString) return '--';
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : new Date(dateString);
    return format(date, 'EEE');
  } catch {
    return '--';
  }
};

// Format full date for forecast
export const formatForecastDate = (dateString) => {
  if (!dateString) return '--';
  try {
    const date = typeof dateString === 'string' ? parseISO(dateString) : new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (format(date, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd')) {
      return 'Today';
    } else if (format(date, 'yyyy-MM-dd') === format(tomorrow, 'yyyy-MM-dd')) {
      return 'Tomorrow';
    } else {
      return format(date, 'EEE, MMM d');
    }
  } catch {
    return dateString;
  }
};

// Get wind direction arrow
export const getWindDirection = (degree) => {
  if (degree === null || degree === undefined) return '';
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degree / 22.5) % 16;
  return directions[index];
};

// Format UV index with description
export const formatUVIndex = (uvIndex) => {
  if (uvIndex === null || uvIndex === undefined) return { value: '--', level: '' };
  
  let level = '';
  if (uvIndex <= 2) level = 'Low';
  else if (uvIndex <= 5) level = 'Moderate';
  else if (uvIndex <= 7) level = 'High';
  else if (uvIndex <= 10) level = 'Very High';
  else level = 'Extreme';
  
  return { value: uvIndex, level };
};

// Format coordinates
export const formatCoordinates = (lat, lon) => {
  if (lat === null || lon === null) return '--';
  const latDir = lat >= 0 ? 'N' : 'S';
  const lonDir = lon >= 0 ? 'E' : 'W';
  return `${Math.abs(lat).toFixed(2)}°${latDir}, ${Math.abs(lon).toFixed(2)}°${lonDir}`;
};

// Capitalize first letter
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// Truncate text
export const truncate = (str, maxLength = 50) => {
  if (!str || str.length <= maxLength) return str;
  return str.substring(0, maxLength) + '...';
};
