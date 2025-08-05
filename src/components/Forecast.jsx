import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, AreaChart, Area } from 'recharts';

const Forecast = () => {
  const [activeTab, setActiveTab] = useState('temperature');
  
  // Mock forecast data (would come from API in real app)
  const forecastData = [
    { day: 'Today', date: 'Aug 6', high: 28, low: 19, precipitation: 20, humidity: 65, wind: 12, condition: 'sunny' },
    { day: 'Tue', date: 'Aug 7', high: 26, low: 18, precipitation: 40, humidity: 70, wind: 15, condition: 'partly-cloudy' },
    { day: 'Wed', date: 'Aug 8', high: 24, low: 17, precipitation: 80, humidity: 85, wind: 18, condition: 'rainy' },
    { day: 'Thu', date: 'Aug 9', high: 25, low: 16, precipitation: 30, humidity: 75, wind: 14, condition: 'cloudy' },
    { day: 'Fri', date: 'Aug 10', high: 27, low: 18, precipitation: 10, humidity: 60, wind: 10, condition: 'sunny' },
    { day: 'Sat', date: 'Aug 11', high: 29, low: 20, precipitation: 0, humidity: 55, wind: 8, condition: 'sunny' },
    { day: 'Sun', date: 'Aug 12', high: 31, low: 22, precipitation: 5, humidity: 50, wind: 11, condition: 'partly-cloudy' },
  ];

  // Calculate forecast summary
  const forecastSummary = {
    maxTemp: Math.max(...forecastData.map(d => d.high)),
    minTemp: Math.min(...forecastData.map(d => d.low)),
    avgTemp: Math.round(forecastData.reduce((sum, d) => sum + d.high, 0) / forecastData.length),
    totalPrecipitation: forecastData.reduce((sum, d) => sum + d.precipitation, 0),
    maxWind: Math.max(...forecastData.map(d => d.wind)),
    rainyDays: forecastData.filter(d => d.precipitation > 50).length
  };

  // Weather icon mapping
  const weatherIcons = {
    sunny: '☀️',
    'partly-cloudy': '⛅',
    cloudy: '☁️',
    rainy: '🌧️',
    stormy: '⛈️',
    snowy: '❄️'
  };

  return (
    <div className="max-w-6xl mx-auto p-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl shadow-xl p-6 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">📈 7-Day Weather Forecast</h1>
            <p className="text-blue-100 mt-2">Detailed predictions and visualizations for the upcoming week</p>
          </div>
          <div className="mt-4 md:mt-0">
            <div className="bg-white/20 rounded-lg px-4 py-2 text-white font-medium">
              <span className="mr-2">📍</span> New York, NY
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow p-4 flex items-center">
          <div className="text-3xl mr-3 text-red-500">🔥</div>
          <div>
            <div className="text-gray-500 text-sm">Peak Temperature</div>
            <div className="font-bold text-xl">{forecastSummary.maxTemp}°C</div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow p-4 flex items-center">
          <div className="text-3xl mr-3 text-blue-500">💧</div>
          <div>
            <div className="text-gray-500 text-sm">Total Precipitation</div>
            <div className="font-bold text-xl">{forecastSummary.totalPrecipitation}mm</div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow p-4 flex items-center">
          <div className="text-3xl mr-3 text-gray-500">💨</div>
          <div>
            <div className="text-gray-500 text-sm">Max Wind</div>
            <div className="font-bold text-xl">{forecastSummary.maxWind} km/h</div>
          </div>
        </div>
        
        <div className="bg-white rounded-xl shadow p-4 flex items-center">
          <div className="text-3xl mr-3 text-blue-400">🌦️</div>
          <div>
            <div className="text-gray-500 text-sm">Rainy Days</div>
            <div className="font-bold text-xl">{forecastSummary.rainyDays} days</div>
          </div>
        </div>
      </div>

      {/* Chart Visualization Section */}
      <div className="bg-white rounded-2xl shadow-xl mb-6 overflow-hidden">
        <div className="border-b border-gray-200">
          <div className="flex flex-wrap">
            {['temperature', 'precipitation', 'wind', 'humidity'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 font-medium text-sm transition-colors ${
                  activeTab === tab
                    ? 'text-blue-600 border-b-2 border-blue-600'
                    : 'text-gray-500 hover:text-gray-700'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
        
        <div className="p-6">
          {activeTab === 'temperature' && (
            <div className="h-80">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">🌡️</span> Temperature Forecast
              </h3>
              <ResponsiveContainer width="100%" height="90%">
                <AreaChart data={forecastData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" />
                  <YAxis unit="°C" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}
                    formatter={(value) => [`${value}°C`, 'Temperature']}
                  />
                  <defs>
                    <linearGradient id="colorHigh" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
                    </linearGradient>
                    <linearGradient id="colorLow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <Area 
                    type="monotone" 
                    dataKey="high" 
                    stroke="#ef4444" 
                    fillOpacity={1} 
                    fill="url(#colorHigh)" 
                    name="High Temp" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="low" 
                    stroke="#3b82f6" 
                    fillOpacity={1} 
                    fill="url(#colorLow)" 
                    name="Low Temp" 
                  />
                  <Legend />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          )}
          
          {activeTab === 'precipitation' && (
            <div className="h-80">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">💧</span> Precipitation Forecast
              </h3>
              <ResponsiveContainer width="100%" height="90%">
                <BarChart data={forecastData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" />
                  <YAxis unit="%" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}
                    formatter={(value) => [`${value}%`, 'Precipitation']}
                  />
                  <Bar 
                    dataKey="precipitation" 
                    fill="#60a5fa" 
                    name="Chance of Rain"
                    radius={[4, 4, 0, 0]}
                  />
                  <Legend />
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
          
          {activeTab === 'wind' && (
            <div className="h-80">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">💨</span> Wind Speed Forecast
              </h3>
              <ResponsiveContainer width="100%" height="90%">
                <LineChart data={forecastData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" />
                  <YAxis unit="km/h" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}
                    formatter={(value) => [`${value} km/h`, 'Wind Speed']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="wind" 
                    stroke="#8b5cf6" 
                    strokeWidth={2} 
                    dot={{ stroke: '#8b5cf6', strokeWidth: 2, r: 4 }} 
                    activeDot={{ r: 8 }} 
                    name="Wind Speed" 
                  />
                  <Legend />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
          
          {activeTab === 'humidity' && (
            <div className="h-80">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">💦</span> Humidity Forecast
              </h3>
              <ResponsiveContainer width="100%" height="90%">
                <LineChart data={forecastData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis dataKey="day" />
                  <YAxis unit="%" />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'white', 
                      borderRadius: '8px',
                      boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                    }}
                    formatter={(value) => [`${value}%`, 'Humidity']}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="humidity" 
                    stroke="#0ea5e9" 
                    strokeWidth={2} 
                    dot={{ stroke: '#0ea5e9', strokeWidth: 2, r: 4 }} 
                    activeDot={{ r: 8 }} 
                    name="Humidity" 
                  />
                  <Legend />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Daily Forecast Breakdown */}
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="border-b border-gray-200 px-6 py-4">
          <h2 className="text-xl font-bold text-gray-800">Daily Forecast</h2>
          <p className="text-gray-600 text-sm">Detailed weather predictions for each day</p>
        </div>
        
        <div className="divide-y divide-gray-100">
          {forecastData.map((day, index) => (
            <div key={index} className="grid grid-cols-1 md:grid-cols-4 p-4 hover:bg-gray-50 transition-colors">
              <div className="flex items-center mb-4 md:mb-0">
                <div className="text-4xl mr-4">{weatherIcons[day.condition]}</div>
                <div>
                  <div className="font-bold text-lg">{day.day}</div>
                  <div className="text-gray-500">{day.date}</div>
                </div>
              </div>
              
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <div className="text-gray-500">Temperature</div>
                  <div className="font-bold text-lg">
                    <span className="text-red-500">{day.high}°</span> / 
                    <span className="text-blue-500"> {day.low}°</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <div className="text-gray-500">Precipitation</div>
                  <div className="font-bold text-lg flex items-center justify-center">
                    <span className="mr-1">💧</span> {day.precipitation}%
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <div className="text-gray-500">Wind</div>
                  <div className="font-bold text-lg flex items-center justify-center">
                    <span className="mr-1">💨</span> {day.wind} km/h
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Insights and Recommendations */}
      <div className="mt-6 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl shadow p-6">
        <h2 className="text-xl font-bold text-amber-800 mb-4 flex items-center">
          <span className="mr-2">💡</span> Weather Insights & Recommendations
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <h3 className="font-semibold text-amber-700 mb-2">Outlook Summary</h3>
            <p className="text-gray-700">
              The upcoming week will start warm and dry, with temperatures peaking on Sunday. 
              Expect moderate rainfall on Wednesday with possible thunderstorms in the afternoon. 
              Weekend conditions are perfect for outdoor activities with plenty of sunshine.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold text-amber-700 mb-2">Planning Recommendations</h3>
            <ul className="list-disc pl-5 text-gray-700 space-y-1">
              <li>Best beach day: Saturday (31°C, sunny)</li>
              <li>Carry an umbrella on Wednesday (80% chance of rain)</li>
              <li>UV index will be high over the weekend - use sunscreen</li>
              <li>Ideal for hiking: Friday and Saturday with light winds</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Data Source */}
      <div className="mt-6 bg-gray-50 rounded-xl p-4 text-center">
        <p className="text-gray-600 text-sm">
          Forecast data provided by <span className="font-medium">OpenWeatherMap</span> • 
          Updated: Today at 9:45 AM • 
          Next update: 3:00 PM
        </p>
      </div>
    </div>
  );
};

export default Forecast;