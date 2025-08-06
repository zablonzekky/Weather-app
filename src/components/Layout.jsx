import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { useWeather } from '../context/WeatherContext';

const Layout = () => {
  const { unitSystem, toggleUnitSystem } = useWeather();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <nav className="bg-blue-600 text-white p-4 shadow-lg">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center">
          <Link to="/" className="text-2xl font-bold mb-4 md:mb-0">
            🌤️ WeatherSphere
          </Link>
          
          <div className="flex items-center space-x-4">
            <div className="flex border border-white rounded-lg overflow-hidden">
              <button 
                className={`px-4 py-2 ${unitSystem === 'metric' ? 'bg-white text-blue-600' : 'bg-transparent'}`}
                onClick={() => toggleUnitSystem('metric')}
              >
                °C
              </button>
              <button 
                className={`px-4 py-2 ${unitSystem === 'imperial' ? 'bg-white text-blue-600' : 'bg-transparent'}`}
                onClick={() => toggleUnitSystem('imperial')}
              >
                °F
              </button>
            </div>
            
            <div className="hidden md:flex space-x-6">
              <Link to="/" className="hover:underline">Dashboard</Link>
              <Link to="/forecast" className="hover:underline">Forecast</Link>
              <Link to="/history" className="hover:underline">History</Link>
              <Link to="/about" className="hover:underline">About</Link>
            </div>
          </div>
        </div>
      </nav>
      
      <main className="container mx-auto p-4 md:p-8">
        <Outlet />
      </main>
      
      <footer className="bg-gray-800 text-white p-6 text-center">
        <p>© {new Date().getFullYear()} WeatherSphere | Weather data provided by OpenWeatherMap</p>
      </footer>
    </div>
  );
};

export default Layout;