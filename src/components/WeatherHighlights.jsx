import React from 'react';

const WeatherHighlights = ({ extremes, unitSystem }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-gradient-to-br from-red-50 to-orange-50 p-4 rounded-xl border border-red-100">
        <div className="flex items-center mb-2">
          <span className="text-3xl mr-3">🔥</span>
          <h3 className="font-bold text-gray-800">Hottest City</h3>
        </div>
        <p className="text-gray-600">{extremes.hottest.city}</p>
        <p className="text-2xl font-bold">
          {extremes.hottest.temp}°{unitSystem === 'metric' ? 'C' : 'F'}
        </p>
      </div>
      
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-4 rounded-xl border border-blue-100">
        <div className="flex items-center mb-2">
          <span className="text-3xl mr-3">❄️</span>
          <h3 className="font-bold text-gray-800">Coldest City</h3>
        </div>
        <p className="text-gray-600">{extremes.coldest.city}</p>
        <p className="text-2xl font-bold">
          {extremes.coldest.temp}°{unitSystem === 'metric' ? 'C' : 'F'}
        </p>
      </div>
      
      <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl border border-blue-100">
        <div className="flex items-center mb-2">
          <span className="text-3xl mr-3">💧</span>
          <h3 className="font-bold text-gray-800">Rainiest</h3>
        </div>
        <p className="text-gray-600">{extremes.rainiest.city}</p>
        <p className="text-2xl font-bold">
          {extremes.rainiest.precipitation}mm
        </p>
      </div>
      
      <div className="bg-gradient-to-br from-gray-50 to-blue-50 p-4 rounded-xl border border-gray-200">
        <div className="flex items-center mb-2">
          <span className="text-3xl mr-3">💨</span>
          <h3 className="font-bold text-gray-800">Windiest</h3>
        </div>
        <p className="text-gray-600">{extremes.windiest.city}</p>
        <p className="text-2xl font-bold">
          {extremes.windiest.wind} {unitSystem === 'metric' ? 'km/h' : 'mph'}
        </p>
      </div>
    </div>
  );
};

export default WeatherHighlights;