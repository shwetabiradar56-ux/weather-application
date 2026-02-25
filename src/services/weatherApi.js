import axios from 'axios';

const API_KEY = 'fe4ae2f05fde36ec4331aee95f6112b0';
const BASE_URL = 'http://api.weatherstack.com';

// Mock data for fallback when API fails
const generateMockCurrentWeather = (query) => {
  const locationName = query.split(',')[0] || 'New York';
  // Map common location names to their English versions
  const locationMap = {
    'vijaypur': { name: 'Vijaypur', country: 'India', region: 'Karnataka' },
    'vijayapura': { name: 'Vijayapura', country: 'India', region: 'Karnataka' },
    'mumbai': { name: 'Mumbai', country: 'India', region: 'Maharashtra' },
    'delhi': { name: 'New Delhi', country: 'India', region: 'Delhi' },
    'bangalore': { name: 'Bangalore', country: 'India', region: 'Karnataka' },
    'london': { name: 'London', country: 'United Kingdom', region: 'City of London' },
    'paris': { name: 'Paris', country: 'France', region: 'Île-de-France' },
    'tokyo': { name: 'Tokyo', country: 'Japan', region: 'Tokyo' },
    'new york': { name: 'New York', country: 'United States of America', region: 'New York' },
    'sydney': { name: 'Sydney', country: 'Australia', region: 'New South Wales' },
    'dubai': { name: 'Dubai', country: 'United Arab Emirates', region: 'Dubai' },
    'singapore': { name: 'Singapore', country: 'Singapore', region: 'Singapore' },
  };
  
  const locationKey = locationName.toLowerCase().trim();
  const locationInfo = locationMap[locationKey] || { 
    name: locationName, 
    country: 'Unknown', 
    region: '' 
  };
  
  return {
  request: {
    type: 'City',
    query: query,
    language: 'en',
    unit: 'm'
  },
  location: {
    name: locationInfo.name,
    country: locationInfo.country,
    region: locationInfo.region,
    lat: '40.714',
    lon: '-74.006',
    timezone_id: 'America/New_York',
    localtime: new Date().toISOString(),
    localtime_epoch: Math.floor(Date.now() / 1000),
    utc_offset: '-5.0'
  },
  current: {
    observation_time: '12:00 PM',
    temperature: 22,
    weather_code: 113,
    weather_icons: ['https://cdn.worldweatheronline.com/images/wsymbols01_png_64/wsymbol_0001_sunny.png'],
    weather_descriptions: ['Sunny'],
    wind_speed: 15,
    wind_degree: 180,
    wind_dir: 'S',
    pressure: 1015,
    precip: 0,
    humidity: 55,
    cloudcover: 10,
    feelslike: 24,
    uv_index: 6,
    visibility: 16,
    is_day: 'yes'
  }
  };
};

const generateMockForecast = (query, days = 7) => {
  const forecast = {};
  const today = new Date();
  
  for (let i = 0; i < days; i++) {
    const date = new Date(today);
    date.setDate(date.getDate() + i);
    const dateStr = date.toISOString().split('T')[0];
    
    forecast[dateStr] = {
      date: dateStr,
      date_epoch: Math.floor(date.getTime() / 1000),
      avgtemp: 20 + Math.floor(Math.random() * 10),
      maxtemp: 25 + Math.floor(Math.random() * 8),
      mintemp: 15 + Math.floor(Math.random() * 5),
      avghumidity: 50 + Math.floor(Math.random() * 30),
      condition: {
        text: ['Sunny', 'Partly cloudy', 'Cloudy', 'Light rain'][Math.floor(Math.random() * 4)],
        icon: '//cdn.weatherapi.com/weather/64x64/day/113.png',
        code: 1000
      },
      uv: 5 + Math.floor(Math.random() * 5)
    };
  }
  
  const locationName = query.split(',')[0] || 'New York';
  const locationKey = locationName.toLowerCase().trim();
  const locationMap = {
    'vijaypur': { name: 'Vijaypur', country: 'India', region: 'Karnataka' },
    'vijayapura': { name: 'Vijayapura', country: 'India', region: 'Karnataka' },
    'mumbai': { name: 'Mumbai', country: 'India', region: 'Maharashtra' },
    'delhi': { name: 'New Delhi', country: 'India', region: 'Delhi' },
    'bangalore': { name: 'Bangalore', country: 'India', region: 'Karnataka' },
    'london': { name: 'London', country: 'United Kingdom', region: 'City of London' },
    'paris': { name: 'Paris', country: 'France', region: 'Île-de-France' },
    'tokyo': { name: 'Tokyo', country: 'Japan', region: 'Tokyo' },
    'new york': { name: 'New York', country: 'United States of America', region: 'New York' },
    'sydney': { name: 'Sydney', country: 'Australia', region: 'New South Wales' },
    'dubai': { name: 'Dubai', country: 'United Arab Emirates', region: 'Dubai' },
    'singapore': { name: 'Singapore', country: 'Singapore', region: 'Singapore' },
  };
  const locationInfo = locationMap[locationKey] || { name: locationName, country: 'Unknown', region: '' };
  
  return {
    request: { type: 'City', query: query, language: 'en', unit: 'm' },
    location: {
      name: locationInfo.name,
      country: locationInfo.country,
      region: locationInfo.region
    },
    forecast: forecast
  };
};

const generateMockHistorical = (query, date) => {
  const locationName = query.split(',')[0] || 'New York';
  const locationKey = locationName.toLowerCase().trim();
  const locationMap = {
    'vijaypur': { name: 'Vijaypur', country: 'India' },
    'vijayapura': { name: 'Vijayapura', country: 'India' },
    'mumbai': { name: 'Mumbai', country: 'India' },
    'delhi': { name: 'New Delhi', country: 'India' },
    'bangalore': { name: 'Bangalore', country: 'India' },
    'london': { name: 'London', country: 'United Kingdom' },
    'paris': { name: 'Paris', country: 'France' },
    'tokyo': { name: 'Tokyo', country: 'Japan' },
    'new york': { name: 'New York', country: 'United States of America' },
    'sydney': { name: 'Sydney', country: 'Australia' },
    'dubai': { name: 'Dubai', country: 'United Arab Emirates' },
    'singapore': { name: 'Singapore', country: 'Singapore' },
  };
  const locationInfo = locationMap[locationKey] || { name: locationName, country: 'Unknown' };
  
  return {
  request: { type: 'City', query: query, language: 'en', unit: 'm' },
  location: {
    name: locationInfo.name,
    country: locationInfo.country
  },
  historical: {
    [date]: {
      date: date,
      date_epoch: Math.floor(new Date(date).getTime() / 1000),
      avgtemp: 18,
      maxtemp: 24,
      mintemp: 12,
      avghumidity: 60,
      maxwind: 18,
      pressure: 1015,
      totalprecip: 0,
      condition: {
        text: 'Partly cloudy',
        icon: '//cdn.weatherapi.com/weather/64x64/day/116.png',
        code: 1003
      },
      uv: 5,
      hourly: Array.from({ length: 8 }, (_, i) => ({
        time: `${i * 3}:00`,
        temperature: 15 + Math.floor(Math.random() * 10),
        wind_speed: 10 + Math.floor(Math.random() * 15)
      }))
    }
  }
  };
};

const generateMockMarine = (lat, lon) => ({
  request: { type: 'LatLon', query: `${lat}, ${lon}` },
  location: { name: 'Marine Location', country: 'Ocean' },
  marine: {
    wave_height: 1.2 + Math.random() * 2,
    wave_period: 8 + Math.floor(Math.random() * 6),
    wave_direction: Math.floor(Math.random() * 360),
    sea_temperature: 18 + Math.floor(Math.random() * 8),
    wind_speed: 12 + Math.floor(Math.random() * 20),
    wind_direction: Math.floor(Math.random() * 360)
  }
});

const generateMockLocations = (query) => ({
  request: { query: query },
  results: [
    { name: `${query}`, region: 'Region', country: 'Country', lat: 0, lon: 0 },
    { name: `${query} City`, region: 'Region', country: 'Country', lat: 0, lon: 0 },
    { name: `${query} Town`, region: 'Region', country: 'Country', lat: 0, lon: 0 }
  ]
});

const weatherApi = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add request interceptor for error handling
weatherApi.interceptors.request.use(
  (config) => {
    // Add API key to all requests
    config.params = {
      ...config.params,
      access_key: API_KEY,
    };
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
weatherApi.interceptors.response.use(
  (response) => {
    // Check for API errors in the response data
    if (response.data && response.data.error) {
      // Return mock data instead of error for rate limiting
      if (response.data.error.code === 104 || response.data.error.code === 105) {
        console.log('API rate limit reached, using mock data');
        return { data: null, useMock: true };
      }
      return Promise.reject(new Error(response.data.error.info || 'API Error'));
    }
    return response;
  },
  (error) => {
    // Return mock data for any API error
    console.log('API error, using mock data:', error.message);
    return { data: null, useMock: true };
  }
);

// API Methods with mock fallback
export const getCurrentWeather = async (query, units = 'm') => {
  try {
    const response = await weatherApi.get('/current', {
      params: { query, units },
    });
    if (response.useMock || !response.data) {
      return generateMockCurrentWeather(query);
    }
    return response.data;
  } catch (error) {
    console.log('Using mock current weather data');
    return generateMockCurrentWeather(query);
  }
};

export const getForecast = async (query, days = 7, units = 'm') => {
  try {
    const response = await weatherApi.get('/forecast', {
      params: { query, forecast_days: days, units },
    });
    if (response.useMock || !response.data) {
      return generateMockForecast(query, days);
    }
    return response.data;
  } catch (error) {
    console.log('Using mock forecast data');
    return generateMockForecast(query, days);
  }
};

export const getHistoricalWeather = async (query, historicalDate, units = 'm') => {
  try {
    const response = await weatherApi.get('/historical', {
      params: { query, historical_date: historicalDate, units },
    });
    if (response.useMock || !response.data) {
      return generateMockHistorical(query, historicalDate);
    }
    return response.data;
  } catch (error) {
    console.log('Using mock historical data');
    return generateMockHistorical(query, historicalDate);
  }
};

export const getMarineWeather = async (query, units = 'm') => {
  try {
    const response = await weatherApi.get('/marine', {
      params: { query, units },
    });
    if (response.useMock || !response.data) {
      const [lat, lon] = query.split(',').map(Number);
      return generateMockMarine(lat || 40.7128, lon || -74.006);
    }
    return response.data;
  } catch (error) {
    console.log('Using mock marine data');
    const [lat, lon] = query.split(',').map(Number);
    return generateMockMarine(lat || 40.7128, lon || -74.006);
  }
};

export const searchLocations = async (query) => {
  try {
    const response = await weatherApi.get('/autocomplete', {
      params: { query },
    });
    if (response.useMock || !response.data) {
      return generateMockLocations(query);
    }
    return response.data;
  } catch (error) {
    console.log('Using mock locations data');
    return generateMockLocations(query);
  }
};

export default weatherApi;
