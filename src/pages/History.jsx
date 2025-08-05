import React, { useState } from 'react';
import { LineChart, Line, AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const History = () => {
  const [timeRange, setTimeRange] = useState('30d');
  
  // Sample historical weather data (would come from API in a real app)
  const historicalData = [
    { date: '2023-07-01', temp: 22, humidity: 65, rain: 0, wind: 8 },
    { date: '2023-07-02', temp: 24, humidity: 60, rain: 0, wind: 10 },
    { date: '2023-07-03', temp: 26, humidity: 55, rain: 0, wind: 12 },
    { date: '2023-07-04', temp: 28, humidity: 50, rain: 0, wind: 9 },
    { date: '2023-07-05', temp: 25, humidity: 70, rain: 5, wind: 15 },
    { date: '2023-07-06', temp: 23, humidity: 75, rain: 12, wind: 18 },
    { date: '2023-07-07', temp: 21, humidity: 80, rain: 8, wind: 14 },
    { date: '2023-07-08', temp: 24, humidity: 65, rain: 2, wind: 10 },
    { date: '2023-07-09', temp: 26, humidity: 60, rain: 0, wind: 8 },
    { date: '2023-07-10', temp: 27, humidity: 55, rain: 0, wind: 7 },
    { date: '2023-07-11', temp: 29, humidity: 45, rain: 0, wind: 6 },
    { date: '2023-07-12', temp: 30, humidity: 40, rain: 0, wind: 5 },
    { date: '2023-07-13', temp: 31, humidity: 35, rain: 0, wind: 7 },
    { date: '2023-07-14', temp: 29, humidity: 50, rain: 0, wind: 9 },
    { date: '2023-07-15', temp: 27, humidity: 60, rain: 0, wind: 11 },
  ];
  
  const statsSummary = {
    avgTemp: 25.8,
    maxTemp: 31,
    minTemp: 21,
    totalRain: 27,
    maxWind: 18,
    avgHumidity: 56.3
  };

  return (
    <div className="max-w-6xl mx-auto p-4 md:p-6">
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6 md:p-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-white">📊 Historical Weather Data</h1>
              <p className="text-blue-100 mt-2 max-w-3xl">
                Explore past weather patterns, analyze trends, and compare conditions over time
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <div className="bg-white/20 rounded-lg p-1 inline-flex">
                {['7d', '30d', '90d', '1y'].map((range) => (
                  <button
                    key={range}
                    onClick={() => setTimeRange(range)}
                    className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                      timeRange === range
                        ? 'bg-white text-blue-600 shadow'
                        : 'text-white hover:bg-white/10'
                    }`}
                  >
                    {range}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        
        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 p-6 border-b">
          {[
            { label: 'Avg Temp', value: `${statsSummary.avgTemp}°C`, icon: '🌡️' },
            { label: 'High Temp', value: `${statsSummary.maxTemp}°C`, icon: '🔥' },
            { label: 'Low Temp', value: `${statsSummary.minTemp}°C`, icon: '❄️' },
            { label: 'Total Rain', value: `${statsSummary.totalRain}mm`, icon: '💧' },
            { label: 'Max Wind', value: `${statsSummary.maxWind} km/h`, icon: '💨' },
            { label: 'Avg Humidity', value: `${statsSummary.avgHumidity}%`, icon: '💦' },
          ].map((stat, index) => (
            <div key={index} className="bg-gray-50 rounded-xl p-4 text-center">
              <div className="text-2xl mb-1">{stat.icon}</div>
              <div className="text-gray-500 text-sm">{stat.label}</div>
              <div className="font-bold text-lg">{stat.value}</div>
            </div>
          ))}
        </div>
        
        {/* Charts Section */}
        <div className="p-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Temperature Chart */}
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">🌡️</span> Temperature Trend
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={historicalData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" />
                    <YAxis unit="°C" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'white', borderRadius: '8px' }} 
                      formatter={(value) => [`${value}°C`, 'Temperature']}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="temp" 
                      stroke="#3b82f6" 
                      strokeWidth={2} 
                      dot={{ stroke: '#3b82f6', strokeWidth: 2, r: 3 }} 
                      activeDot={{ r: 6 }} 
                      name="Temperature" 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            {/* Precipitation Chart */}
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">💧</span> Precipitation
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={historicalData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" />
                    <YAxis unit="mm" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'white', borderRadius: '8px' }}
                      formatter={(value) => [`${value}mm`, 'Rainfall']}
                    />
                    <Legend />
                    <Bar 
                      dataKey="rain" 
                      fill="#60a5fa" 
                      name="Rainfall" 
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            {/* Humidity Chart */}
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">💦</span> Humidity
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={historicalData}
                    margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
                  >
                    <defs>
                      <linearGradient id="colorHumidity" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#93c5fd" stopOpacity={0.8}/>
                        <stop offset="95%" stopColor="#93c5fd" stopOpacity={0.1}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" />
                    <YAxis unit="%" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'white', borderRadius: '8px' }}
                      formatter={(value) => [`${value}%`, 'Humidity']}
                    />
                    <Legend />
                    <Area 
                      type="monotone" 
                      dataKey="humidity" 
                      stroke="#3b82f6" 
                      fillOpacity={1} 
                      fill="url(#colorHumidity)" 
                      name="Humidity" 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
            
            {/* Wind Chart */}
            <div className="bg-gray-50 rounded-xl p-4">
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <span className="mr-2">💨</span> Wind Speed
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={historicalData}
                    margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="date" />
                    <YAxis unit="km/h" />
                    <Tooltip 
                      contentStyle={{ backgroundColor: 'white', borderRadius: '8px' }}
                      formatter={(value) => [`${value} km/h`, 'Wind Speed']}
                    />
                    <Legend />
                    <Line 
                      type="monotone" 
                      dataKey="wind" 
                      stroke="#60a5fa" 
                      strokeWidth={2} 
                      dot={{ stroke: '#60a5fa', strokeWidth: 2, r: 3 }} 
                      activeDot={{ r: 6 }} 
                      name="Wind Speed" 
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
        
        {/* Data Source */}
        <div className="bg-gray-50 p-6 border-t">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-700 mb-1">Data Source</h3>
              <p className="text-gray-500 text-sm">
                Historical weather data provided by OpenWeatherMap Historical API
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <button className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors flex items-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" />
                </svg>
                Download Data
              </button>
            </div>
          </div>
        </div>
      </div>
      
      {/* Insights */}
      <div className="mt-6 bg-white rounded-2xl shadow-xl p-6">
        <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
          <span className="mr-2">🔍</span> Historical Insights
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
            <h3 className="font-semibold text-blue-700 mb-2">Temperature Analysis</h3>
            <p className="text-gray-600">
              July has shown a warming trend over the past 5 years, with average temperatures increasing by 1.2°C since 2018.
            </p>
          </div>
          <div className="bg-green-50 border border-green-100 rounded-xl p-4">
            <h3 className="font-semibold text-green-700 mb-2">Rainfall Patterns</h3>
            <p className="text-gray-600">
              This month has seen 25% more rainfall compared to the historical average for July over the past decade.
            </p>
          </div>
          <div className="bg-purple-50 border border-purple-100 rounded-xl p-4">
            <h3 className="font-semibold text-purple-700 mb-2">Wind Trends</h3>
            <p className="text-gray-600">
              Wind speeds have been consistently higher in the afternoons, averaging 15 km/h between 1-4 PM.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default History;