// Units
export const UNITS = {
  METRIC: 'm',
  SCIENTIFIC: 's',
  FAHRENHEIT: 'f',
};

export const UNIT_LABELS = {
  [UNITS.METRIC]: {
    temperature: '°C',
    speed: 'km/h',
    pressure: 'mb',
    precipitation: 'mm',
    visibility: 'km',
  },
  [UNITS.SCIENTIFIC]: {
    temperature: 'K',
    speed: 'km/h',
    pressure: 'mb',
    precipitation: 'mm',
    visibility: 'km',
  },
  [UNITS.FAHRENHEIT]: {
    temperature: '°F',
    speed: 'mph',
    pressure: 'mb',
    precipitation: 'in',
    visibility: 'miles',
  },
};

// Weather condition codes mapping to icons
export const WEATHER_ICONS = {
  sunny: 'sun',
  clear: 'sun',
  'partly cloudy': 'cloud-sun',
  cloudy: 'cloud',
  overcast: 'cloud',
  mist: 'wind',
  fog: 'wind',
  rain: 'cloud-rain',
  'light rain': 'cloud-drizzle',
  'heavy rain': 'cloud-rain',
  drizzle: 'cloud-drizzle',
  snow: 'snowflake',
  'light snow': 'snowflake',
  'heavy snow': 'snowflake',
  sleet: 'cloud-hail',
  thunder: 'cloud-lightning',
  'thunderstorm': 'cloud-lightning',
  default: 'cloud',
};

// Navigation tabs
export const TABS = {
  CURRENT: 'current',
  FORECAST: 'forecast',
  HISTORICAL: 'historical',
  MARINE: 'marine',
  LOCATIONS: 'locations',
};

export const TAB_LABELS = {
  [TABS.CURRENT]: 'Current Weather',
  [TABS.FORECAST]: 'Forecast',
  [TABS.HISTORICAL]: 'Historical',
  [TABS.MARINE]: 'Marine',
  [TABS.LOCATIONS]: 'Locations',
};

// Forecast days options
export const FORECAST_DAYS_OPTIONS = [3, 7, 10, 14];

// Local storage keys
export const STORAGE_KEYS = {
  SEARCH_HISTORY: 'weather_search_history',
  SAVED_LOCATIONS: 'weather_saved_locations',
  UNIT_PREFERENCE: 'weather_unit_preference',
};

// Maximum search history items
export const MAX_SEARCH_HISTORY = 10;

// Maximum saved locations
export const MAX_SAVED_LOCATIONS = 5;

// Debounce delay for search
export const SEARCH_DEBOUNCE_MS = 300;
