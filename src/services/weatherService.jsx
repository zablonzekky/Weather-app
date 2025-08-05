// src/services/weatherService.jsx
import axios from 'axios';

const BASE_URL = 'https://api.openweathermap.org/data/2.5';
const apiKey = process.env.REACT_APP_WEATHER_API_KEY; // ✅ Declare once and reuse

// Get current weather by city name
export const getCurrentWeather = async (city) => {
  try {
    const response = await axios.get(`${BASE_URL}/weather`, {
      params: {
        q: city,
        units: 'metric',
        appid: apiKey,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching current weather:', error);
    throw error;
  }
};

// Get historical weather using coordinates and timestamp
export const getHistoricalWeather = async (lat, lon, timestamp) => {
  try {
    const response = await axios.get(`${BASE_URL}/onecall/timemachine`, {
      params: {
        lat,
        lon,
        dt: timestamp,
        units: 'metric',
        appid: apiKey,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching historical weather:', error);
    throw error;
  }
};

// Get weather forecast by city name
export const getForecast = async (city, units = 'metric') => {
  try {
    const response = await axios.get(`${BASE_URL}/forecast`, {
      params: {
        q: city,
        units,
        appid: apiKey,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching forecast:', error);
    throw error;
  }
};
