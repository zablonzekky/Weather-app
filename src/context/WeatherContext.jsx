import React, { createContext, useState, useContext, useEffect } from 'react';
import { getCurrentWeather, getForecast, getHistoricalWeather } from '../services/weatherService';

const WeatherContext = createContext();

export const useWeather = () => useContext(WeatherContext);

export const WeatherProvider = ({ children }) => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [history, setHistory] = useState(null);
  const [unitSystem, setUnitSystem] = useState('metric');
  const [recentLocations, setRecentLocations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Load recent locations from localStorage
  useEffect(() => {
    const savedLocations = localStorage.getItem('recentLocations');
    if (savedLocations) {
      setRecentLocations(JSON.parse(savedLocations));
    }
  }, []);

  // Save recent locations to localStorage
  useEffect(() => {
    localStorage.setItem('recentLocations', JSON.stringify(recentLocations));
  }, [recentLocations]);

  // Fetch weather data for a location
  const fetchWeatherData = async (location) => {
    setLoading(true);
    setError(null);
    
    try {
      // Fetch current weather
      const current = await getCurrentWeather(location, unitSystem);
      setCurrentWeather(current);
      
      // Fetch forecast
      const forecastData = await getForecast(location, unitSystem);
      setForecast(forecastData);
      
      // Add to recent locations
      const newLocation = {
        id: current.id,
        name: current.name,
        country: current.sys.country,
        coord: current.coord
      };
      
      setRecentLocations(prev => [
        newLocation,
        ...prev.filter(loc => loc.id !== current.id).slice(0, 4)
      ]);
      
      return current.coord; // Return coordinates for historical data
    } catch (err) {
      setError(err.message || 'Failed to fetch weather data');
      return null;
    } finally {
      setLoading(false);
    }
  };

  // Fetch historical weather
  const fetchHistoricalData = async (coord) => {
    if (!coord) return;
    
    setLoading(true);
    try {
      // Get date range (last 30 days)
      const endDate = new Date();
      const startDate = new Date();
      startDate.setDate(endDate.getDate() - 30);
      
      const historyData = await getHistoricalWeather(
        coord.lat,
        coord.lon,
        startDate,
        endDate,
        unitSystem
      );
      setHistory(historyData);
    } catch (err) {
      console.error('Error fetching historical data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle location search
  const searchLocation = async (location) => {
    const coords = await fetchWeatherData(location);
    if (coords) {
      fetchHistoricalData(coords);
    }
  };

  // Handle geolocation
  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          await searchLocation(`${latitude},${longitude}`);
        },
        (error) => {
          setError('Geolocation blocked. Please enable location services.');
        }
      );
    } else {
      setError('Geolocation is not supported by your browser.');
    }
  };

  // Toggle unit system
  const toggleUnitSystem = () => {
    const newUnit = unitSystem === 'metric' ? 'imperial' : 'metric';
    setUnitSystem(newUnit);
    
    // Refresh data if we have a current location
    if (currentWeather) {
      searchLocation(currentWeather.name);
    }
  };

  return (
    <WeatherContext.Provider
      value={{
        currentWeather,
        forecast,
        history,
        recentLocations,
        unitSystem,
        loading,
        error,
        searchLocation,
        getCurrentLocation,
        toggleUnitSystem
      }}
    >
      {children}
    </WeatherContext.Provider>
  );
};