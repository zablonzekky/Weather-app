import React, { useState, useEffect } from 'react';
import { getCurrentWeather, getForecast, getWeatherExtremes } from '../services/weatherService';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import ForecastChart from '../components/ForecastChart';
import WeatherHighlights from '../components/WeatherHighlights';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';

const Dashboard = () => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [weatherExtremes, setWeatherExtremes] = useState(null);
  const [recentCities, setRecentCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unitSystem, setUnitSystem] = useState('metric');
  const [lastUpdated, setLastUpdated] = useState(null);

  // Load recently viewed cities from localStorage on mount
  useEffect(() => {
    const savedCities = localStorage.getItem('recentCities');
    if (savedCities) {
      setRecentCities(JSON.parse(savedCities));
    }
    
    // Fetch global weather extremes on initial load
    fetchWeatherExtremes();
  }, []);

  // Save recent cities to localStorage when updated
  useEffect(() => {
    localStorage.setItem('recentCities', JSON.stringify(recentCities));
  }, [recentCities]);

  // Fetch weather extremes for the highlights section
  const fetchWeatherExtremes = async () => {
    try {
      const extremes = await getWeatherExtremes();
      setWeatherExtremes(extremes);
    } catch (err) {
      console.error('Failed to fetch weather extremes:', err);
      // Fallback to static data if API fails
      setWeatherExtremes({
        hottest: { city: 'Riyadh, Saudi Arabia', temp: 42 },
        coldest: { city: 'Yakutsk, Russia', temp: -35 },
        rainiest: { city: 'Mawsynram, India', precipitation: 467 },
        windiest: { city: 'Wellington, NZ', wind: 72 }
      });
    }
  };

  const handleSearch = async (query) => {
    if (!query.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      // API INTEGRATION POINT: Fetch current weather
      const current = await getCurrentWeather(query, unitSystem);
      setCurrentWeather(current);
      
      // API INTEGRATION POINT: Fetch 5-day forecast
      const forecast = await getForecast(query, unitSystem);
      setForecastData(forecast);
      
      // Add to recent cities (without duplicates)
      setRecentCities(prev => [
        { 
          id: current.id, 
          name: current.name, 
          country: current.sys.country,
          coord: current.coord
        },
        ...prev.filter(city => city.id !== current.id).slice(0, 4) // Keep only 5 recent
      ]);
      
      setLastUpdated(new Date());
      
    } catch (err) {
      setError('City not found. Please try another location.');
      console.error('API Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleUnitChange = (unit) => {
    setUnitSystem(unit);
    // When unit changes, re-fetch data for current location
    if (currentWeather) {
      handleSearch(currentWeather.name);
    }
  };

  // Handle geolocation to get user's current position
  const handleGetLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          try {
            // Search by coordinates
            await handleSearch(`${latitude},${longitude}`);
          } catch (err) {
            setError('Failed to get location. Please try searching manually.');
          }
        },
        (err) => {
          setError('Geolocation blocked. Please enable location services.');
        }
      );
    } else {
      setError('Geolocation is not supported by your browser.');
    }
  };

  // Refresh current weather data
  const handleRefresh = () => {
    if (currentWeather) {
      handleSearch(currentWeather.name);
    }
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <header className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            🌤️ Global Weather Dashboard
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Track real-time weather, forecasts, and historical patterns for cities worldwide
          </p>
        </header>

        {/* Search and Controls */}
        <section className="bg-white rounded-xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 mb-6">
            <SearchBar 
              onSearch={handleSearch} 
              loading={loading}
              placeholder="Search city, region or coordinates..."
            />
            
            <div className="flex items-center space-x-4">
              <button 
                onClick={handleGetLocation}
                className="flex items-center px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                aria-label="Use my current location"
              >
                <span className="mr-2">📍</span> My Location
              </button>
              
              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <button 
                  onClick={() => handleUnitChange('metric')}
                  className={`px-4 py-2 transition-colors ${
                    unitSystem === 'metric' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                  aria-label="Switch to Celsius"
                >
                  °C
                </button>
                <button 
                  onClick={() => handleUnitChange('imperial')}
                  className={`px-4 py-2 transition-colors ${
                    unitSystem === 'imperial' 
                      ? 'bg-blue-500 text-white' 
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}
                  aria-label="Switch to Fahrenheit"
                >
                  °F
                </button>
              </div>
            </div>
          </div>

          {error && <ErrorAlert message={error} onClose={() => setError(null)} />}

          {/* Recent Searches */}
          {recentCities.length > 0 && (
            <div className="mt-6">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-gray-700 font-medium">Recent Locations:</h3>
                <button 
                  onClick={handleRefresh}
                  className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                  disabled={loading}
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Refresh Data
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {recentCities.map((city) => (
                  <button
                    key={city.id}
                    onClick={() => handleSearch(city.name)}
                    className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm transition-colors flex items-center"
                  >
                    {city.name}, {city.country}
                  </button>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* Loading State */}
        {loading && (
          <div className="flex justify-center my-12">
            <LoadingSpinner size="large" />
          </div>
        )}

        {/* Weather Display */}
        {currentWeather && !loading && (
          <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            {/* Current Weather Card */}
            <div className="lg:col-span-1">
              <WeatherCard 
                weather={currentWeather} 
                unitSystem={unitSystem} 
              />
            </div>
            
            {/* Forecast Chart */}
            <div className="lg:col-span-2 bg-white rounded-xl shadow-lg p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800 flex items-center">
                  <span className="mr-2">📈</span> 5-Day Forecast
                </h2>
                {lastUpdated && (
                  <span className="text-sm text-gray-500">
                    Updated: {lastUpdated.toLocaleTimeString()}
                  </span>
                )}
              </div>
              
              {forecastData ? (
                <ForecastChart 
                  data={forecastData.list} 
                  unitSystem={unitSystem}
                />
              ) : (
                <div className="h-64 flex items-center justify-center">
                  <LoadingSpinner />
                </div>
              )}
            </div>
          </section>
        )}

        {/* Global Weather Highlights */}
        <section className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="mr-2">🌍</span> Global Weather Highlights
          </h2>
          
          {weatherExtremes ? (
            <WeatherHighlights extremes={weatherExtremes} unitSystem={unitSystem} />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="animate-pulse">
                  <div className="bg-gray-200 rounded-xl p-4 h-32"></div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Data Source Attribution */}
        <footer className="mt-8 text-center text-gray-600 text-sm">
          <p>Weather data provided by OpenWeatherMap • Updated: {new Date().toLocaleTimeString()}</p>
        </footer>
      </div>
    </main>
  );
};

export default Dashboard;