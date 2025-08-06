import axios from 'axios';

const API_KEY = 'b8a6bdcb5e7e822d9c90d36a6dea754d';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

// ✅ Get current weather by city or coordinates
export const getCurrentWeather = async (location, units = 'metric') => {
  try {
    const isCoords = location.includes(',');
    const [lat, lon] = isCoords ? location.split(',') : [];

    const response = await axios.get(`${BASE_URL}/weather`, {
      params: isCoords
        ? { lat, lon, units, appid: API_KEY }
        : { q: location, units, appid: API_KEY }
    });

    return response.data;
  } catch (error) {
    console.error('Current weather error:', error.response?.data || error.message);
    throw new Error('Failed to fetch current weather');
  }
};

// ✅ Get 5-day forecast (city name only)
export const getForecast = async (location, units = 'metric') => {
  try {
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        q: location,
        units,
        appid: API_KEY,
        cnt: 40 // 5 days * 8 intervals/day
      }
    });
    return response.data;
  } catch (error) {
    console.error('Forecast error:', error.response?.data || error.message);
    throw new Error('Failed to fetch forecast');
  }
};

// ✅ Get historical weather (Premium feature)
export const getHistoricalWeather = async (lat, lon, start, end, units = 'metric') => {
  try {
    const response = await axios.get(`${BASE_URL}/onecall/timemachine`, {
      params: {
        lat,
        lon,
        dt: Math.floor(start.getTime() / 1000),
        units,
        appid: API_KEY
      }
    });
    return response.data;
  } catch (error) {
    console.error('Historical weather error:', error.response?.data || 'Premium API required');
    return mockHistoricalData(); // fallback for dev
  }
};

// ✅ Mock data fallback
const mockHistoricalData = () => {
  return {
    temps: [22, 24, 23, 25],
    humidity: [60, 55, 58, 62]
  };
};

// ✅ Get max and min temp from forecast
export const getWeatherExtremes = async (location, units = 'metric') => {
  try {
    if (!location) {
      throw new Error('Location is required for weather extremes');
    }

    const forecast = await getForecast(location, units);
    const temps = forecast.list.map(entry => entry.main.temp);
    const maxTemp = Math.max(...temps);
    const minTemp = Math.min(...temps);

    return { maxTemp, minTemp };
  } catch (error) {
    console.error('Extremes calculation error:', error.response?.data || error.message);
    throw new Error('Failed to calculate weather extremes');
  }
};
