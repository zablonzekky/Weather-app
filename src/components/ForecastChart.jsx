import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const ForecastChart = ({ data, unitSystem }) => {
  if (!data || data.length === 0) return null;

  // Transform data for charting
  const chartData = data.map(item => ({
    datetime: item.dt_txt,
    temp: item.main.temp,
    humidity: item.main.humidity,
    rain: item.rain ? item.rain['3h'] || 0 : 0,
    wind: item.wind.speed
  }));

  // Group by day
  const dailyData = chartData.reduce((acc, item) => {
    const date = item.datetime.split(' ')[0];
    if (!acc[date]) {
      acc[date] = {
        date,
        minTemp: item.temp,
        maxTemp: item.temp,
        precipitation: 0,
        humidity: 0,
        wind: 0,
        count: 0
      };
    }
    
    acc[date].minTemp = Math.min(acc[date].minTemp, item.temp);
    acc[date].maxTemp = Math.max(acc[date].maxTemp, item.temp);
    acc[date].precipitation += item.rain;
    acc[date].humidity += item.humidity;
    acc[date].wind += item.wind;
    acc[date].count++;
    
    return acc;
  }, {});

  // Calculate averages
  const aggregatedData = Object.values(dailyData).map(day => ({
    date: new Date(day.date).toLocaleDateString('en-US', { weekday: 'short' }),
    minTemp: Math.round(day.minTemp),
    maxTemp: Math.round(day.maxTemp),
    precipitation: Math.round(day.precipitation),
    humidity: Math.round(day.humidity / day.count),
    wind: Math.round(day.wind / day.count)
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={aggregatedData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
        <XAxis dataKey="date" />
        <YAxis />
        <Tooltip 
          contentStyle={{ 
            backgroundColor: 'white', 
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
          }}
          formatter={(value) => [`${value}${unitSystem === 'metric' ? '°C' : '°F'}`, 'Temperature']}
        />
        <Legend />
        <Line 
          type="monotone" 
          dataKey="maxTemp" 
          stroke="#ef4444" 
          strokeWidth={2} 
          name={`Max Temp (${unitSystem === 'metric' ? '°C' : '°F'})`} 
        />
        <Line 
          type="monotone" 
          dataKey="minTemp" 
          stroke="#3b82f6" 
          strokeWidth={2} 
          name={`Min Temp (${unitSystem === 'metric' ? '°C' : '°F'})`} 
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default ForecastChart;