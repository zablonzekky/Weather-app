import React from 'react';

const WeatherCard = ({ weather }) => {
  if (!weather) return null;

  return (
    <div className="p-6 bg-white shadow rounded mt-4">
      <h2 className="text-2xl font-bold">{weather.name}</h2>
      <p>{weather.weather[0].description}</p>
      <p>🌡️ Temp: {weather.main.temp} °C</p>
      <p>💧 Humidity: {weather.main.humidity}%</p>
      <p>🌬️ Wind: {weather.wind.speed} m/s</p>
    </div>
  );
};

export default WeatherCard;
