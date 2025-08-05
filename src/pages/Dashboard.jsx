import React, { useState, useEffect } from 'react';
import { getCurrentWeather, getForecast } from '../services/weatherService';
import SearchBar from '../components/SearchBar';
import WeatherCard from '../components/WeatherCard';
import ForecastChart from '../components/Forecast';

const Dashboard = () => {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [recentCities, setRecentCities] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [unitSystem, setUnitSystem] = useState('metric'); // 'metric' or 'imperial'

  // Load recently viewed cities from localStorage on mount
  useEffect(() => {
    const savedCities = localStorage.getItem('recentCities');
    if (savedCities) {
      setRecentCities(JSON.parse(savedCities));
    }
  }, []);

  // Save recent cities to localStorage when updated
  useEffect(() => {
    localStorage.setItem('recentCities', JSON.stringify(recentCities));
  }, [recentCities]);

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
        { id: current.id, name: current.name, country: current.sys.country },
        ...prev.filter(city => city.id !== current.id).slice(0, 4) // Keep only 5 recent
      ]);
      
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
          // Reverse geocoding API call would go here to get city name
          // For now, we'll search by coordinates directly
          handleSearch(`${latitude},${longitude}`);
        },
        (err) => {
          setError('Geolocation blocked. Please enable location services.');
        }
      );
    } else {
      setError('Geolocation is not supported by your browser.');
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
              >
                <span className="mr-2">📍</span> My Location
              </button>
              
              <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                <button 
                  onClick={() => handleUnitChange('metric')}
                  className={`px-4 py-2 ${unitSystem === 'metric' ? 'bg-blue-500 text-white' : 'bg-gray-50'}`}
                >
                  °C
                </button>
                <button 
                  onClick={() => handleUnitChange('imperial')}
                  className={`px-4 py-2 ${unitSystem === 'imperial' ? 'bg-blue-500 text-white' : 'bg-gray-50'}`}
                >
                  °F
                </button>
              </div>
            </div>
          </div>

          {error && (
            <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-4 rounded">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {/* Recent Searches */}
          {recentCities.length > 0 && (
            <div className="mt-6">
              <h3 className="text-gray-700 font-medium mb-3">Recent Locations:</h3>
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

        {/* Weather Display */}
        {currentWeather && (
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
              <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
                <span className="mr-2">📈</span> 5-Day Forecast
              </h2>
              {forecastData ? (
                <ForecastChart 
                  data={forecastData.list} 
                  unitSystem={unitSystem}
                />
              ) : (
                <p>Loading forecast data...</p>
              )}
            </div>
          </section>
        )}

        {/* Global Weather Highlights */}
        <section className="bg-white rounded-xl shadow-lg p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="mr-2">🌍</span> Global Weather Highlights
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* API INTEGRATION POINT: These would be populated with global weather data */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
              <div className="flex items-center mb-2">
                <span className="text-3xl mr-3">🔥</span>
                <h3 className="font-bold text-gray-800">Hottest City</h3>
              </div>
              <p className="text-gray-600">Riyadh, Saudi Arabia</p>
              <p className="text-2xl font-bold">42°C</p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
              <div className="flex items-center mb-2">
                <span className="text-3xl mr-3">❄️</span>
                <h3 className="font-bold text-gray-800">Coldest City</h3>
              </div>
              <p className="text-gray-600">Yakutsk, Russia</p>
              <p className="text-2xl font-bold">-35°C</p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
              <div className="flex items-center mb-2">
                <span className="text-3xl mr-3">💧</span>
                <h3 className="font-bold text-gray-800">Rainiest</h3>
              </div>
              <p className="text-gray-600">Mawsynram, India</p>
              <p className="text-2xl font-bold">467mm</p>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-4 rounded-xl border border-blue-200">
              <div className="flex items-center mb-2">
                <span className="text-3xl mr-3">💨</span>
                <h3 className="font-bold text-gray-800">Windiest</h3>
              </div>
              <p className="text-gray-600">Wellington, NZ</p>
              <p className="text-2xl font-bold">72 km/h</p>
            </div>
          </div>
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