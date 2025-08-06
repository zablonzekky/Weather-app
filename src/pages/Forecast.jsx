import React, { useContext, useEffect, useState } from 'react';
import { useWeather } from '../context/WeatherContext';
import { LineChart, BarChart, AreaChart, Line, Bar, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';

const Forecast = () => {
  const { forecast, unitSystem, currentWeather, loading, error, searchLocation } = useWeather();
  const [activeTab, setActiveTab] = useState('temperature');
  const [localForecast, setLocalForecast] = useState(null);
  
  // Weather icon mapping
  const weatherIcons = {
    '01d': '☀️', '01n': '🌙', 
    '02d': '⛅', '02n': '⛅',
    '03d': '☁️', '03n': '☁️',
    '04d': '☁️', '04n': '☁️',
    '09d': '🌧️', '09n': '🌧️',
    '10d': '🌦️', '10n': '🌦️',
    '11d': '⛈️', '11n': '⛈️',
    '13d': '❄️', '13n': '❄️',
    '50d': '🌫️', '50n': '🌫️'
  };

  // Transform forecast data for display
  useEffect(() => {
    if (forecast && forecast.list) {
      // Group forecast by day
      const dailyForecast = {};
      forecast.list.forEach(item => {
        const date = item.dt_txt.split(' ')[0];
        if (!dailyForecast[date]) {
          dailyForecast[date] = {
            date,
            minTemp: item.main.temp_min,
            maxTemp: item.main.temp_max,
            humidity: [],
            wind: [],
            precipitation: 0,
            conditions: [],
            timestamp: item.dt * 1000
          };
        }
        
        // Update min/max temps
        dailyForecast[date].minTemp = Math.min(dailyForecast[date].minTemp, item.main.temp_min);
        dailyForecast[date].maxTemp = Math.max(dailyForecast[date].maxTemp, item.main.temp_max);
        
        // Accumulate humidity and wind for averaging
        dailyForecast[date].humidity.push(item.main.humidity);
        dailyForecast[date].wind.push(item.wind.speed);
        
        // Accumulate precipitation
        if (item.rain && item.rain['3h']) {
          dailyForecast[date].precipitation += item.rain['3h'];
        }
        
        // Track conditions
        dailyForecast[date].conditions.push(item.weather[0].icon);
      });
      
      // Calculate averages and determine primary condition
      const formattedData = Object.values(dailyForecast).map(day => {
        // Find most frequent condition
        const conditionCounts = {};
        day.conditions.forEach(cond => {
          conditionCounts[cond] = (conditionCounts[cond] || 0) + 1;
        });
        const primaryCondition = Object.keys(conditionCounts).reduce((a, b) => 
          conditionCounts[a] > conditionCounts[b] ? a : b
        );
        
        return {
          date: new Date(day.timestamp).toLocaleDateString('en-US', { weekday: 'short' }),
          fullDate: day.date,
          minTemp: Math.round(day.minTemp),
          maxTemp: Math.round(day.maxTemp),
          precipitation: Math.round(day.precipitation),
          humidity: Math.round(day.humidity.reduce((a, b) => a + b, 0) / day.humidity.length),
          wind: Math.round(day.wind.reduce((a, b) => a + b, 0) / day.wind.length),
          condition: primaryCondition,
          conditionIcon: weatherIcons[primaryCondition] || '❓'
        };
      });
      
      setLocalForecast(formattedData.slice(0, 5)); // Get next 5 days
    }
  }, [forecast]);

  // Automatically fetch forecast when current weather changes
  useEffect(() => {
    if (currentWeather && !forecast) {
      searchLocation(currentWeather.name);
    }
  }, [currentWeather, forecast, searchLocation]);

  // Calculate forecast summary
  const forecastSummary = localForecast ? {
    maxTemp: Math.max(...localForecast.map(d => d.maxTemp)),
    minTemp: Math.min(...localForecast.map(d => d.minTemp)),
    avgTemp: Math.round(localForecast.reduce((sum, d) => sum + d.maxTemp, 0) / localForecast.length),
    totalPrecipitation: localForecast.reduce((sum, d) => sum + d.precipitation, 0),
    maxWind: Math.max(...localForecast.map(d => d.wind)),
    rainyDays: localForecast.filter(d => d.precipitation > 0).length
  } : null;

  return (
    <div className="max-w-6xl mx-auto p-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl shadow-xl p-6 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">📈 7-Day Weather Forecast</h1>
            <p className="text-blue-100 mt-2">Detailed predictions for {currentWeather?.name || 'your location'}</p>
          </div>
          <div className="mt-4 md:mt-0">
            <div className="bg-white/20 rounded-lg px-4 py-2 text-white font-medium">
              <span className="mr-2">📍</span> 
              {currentWeather ? `${currentWeather.name}, ${currentWeather.sys.country}` : 'Global'}
            </div>
          </div>
        </div>
      </div>

      {loading && (
        <div className="flex justify-center my-12">
          <LoadingSpinner size="large" />
        </div>
      )}

      {error && <ErrorAlert message={error} />}

      {!loading && !error && localForecast && (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {[
              { label: 'Peak Temperature', value: `${forecastSummary.maxTemp}°`, icon: '🔥', unit: '' },
              { label: 'Total Precipitation', value: `${forecastSummary.totalPrecipitation}`, icon: '💧', unit: 'mm' },
              { label: 'Max Wind', value: `${forecastSummary.maxWind}`, icon: '💨', unit: unitSystem === 'metric' ? 'km/h' : 'mph' },
              { label: 'Rainy Days', value: `${forecastSummary.rainyDays}`, icon: '🌦️', unit: 'days' }
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow p-4 flex items-center">
                <div className="text-3xl mr-3">{stat.icon}</div>
                <div>
                  <div className="text-gray-500 text-sm">{stat.label}</div>
                  <div className="font-bold text-xl">{stat.value}{stat.unit}</div>
                </div>
              </div>
            ))}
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
                    <AreaChart data={localForecast}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="date" />
                      <YAxis unit={unitSystem === 'metric' ? '°C' : '°F'} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'white', 
                          borderRadius: '8px',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                        }}
                        formatter={(value) => [`${value}${unitSystem === 'metric' ? '°C' : '°F'}`, 'Temperature']}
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
                        dataKey="maxTemp" 
                        stroke="#ef4444" 
                        fillOpacity={1} 
                        fill="url(#colorHigh)" 
                        name="High Temp" 
                      />
                      <Area 
                        type="monotone" 
                        dataKey="minTemp" 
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
                    <BarChart data={localForecast}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="date" />
                      <YAxis unit="mm" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'white', 
                          borderRadius: '8px',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                        }}
                        formatter={(value) => [`${value}mm`, 'Precipitation']}
                      />
                      <Bar 
                        dataKey="precipitation" 
                        fill="#60a5fa" 
                        name="Precipitation"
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
                    <LineChart data={localForecast}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="date" />
                      <YAxis unit={unitSystem === 'metric' ? 'km/h' : 'mph'} />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: 'white', 
                          borderRadius: '8px',
                          boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
                        }}
                        formatter={(value) => [`${value} ${unitSystem === 'metric' ? 'km/h' : 'mph'}`, 'Wind Speed']}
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
                    <LineChart data={localForecast}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                      <XAxis dataKey="date" />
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
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-6">
            <div className="border-b border-gray-200 px-6 py-4">
              <h2 className="text-xl font-bold text-gray-800">Daily Forecast</h2>
              <p className="text-gray-600 text-sm">Detailed weather predictions for each day</p>
            </div>
            
            <div className="divide-y divide-gray-100">
              {localForecast.map((day, index) => (
                <div key={index} className="grid grid-cols-1 md:grid-cols-4 p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center mb-4 md:mb-0">
                    <div className="text-4xl mr-4">{day.conditionIcon}</div>
                    <div>
                      <div className="font-bold text-lg">{day.date}</div>
                      <div className="text-gray-500">{day.fullDate}</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-gray-500">Temperature</div>
                      <div className="font-bold text-lg">
                        <span className="text-red-500">{day.maxTemp}°</span> / 
                        <span className="text-blue-500"> {day.minTemp}°</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-gray-500">Precipitation</div>
                      <div className="font-bold text-lg flex items-center justify-center">
                        <span className="mr-1">💧</span> {day.precipitation}mm
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-center">
                    <div className="text-center">
                      <div className="text-gray-500">Wind</div>
                      <div className="font-bold text-lg flex items-center justify-center">
                        <span className="mr-1">💨</span> {day.wind} {unitSystem === 'metric' ? 'km/h' : 'mph'}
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
                  The upcoming week will start with {localForecast[0].conditionIcon} conditions. 
                  Temperatures will range from {localForecast[0].minTemp}° to {localForecast[0].maxTemp}°. 
                  {localForecast.some(d => d.precipitation > 5) ? 
                    ' Expect some rainy days ahead, especially around mid-week.' : 
                    ' No significant precipitation is expected in the coming days.'
                  }
                </p>
              </div>
              
              <div>
                <h3 className="font-semibold text-amber-700 mb-2">Planning Recommendations</h3>
                <ul className="list-disc pl-5 text-gray-700 space-y-1">
                  {localForecast.some(d => d.maxTemp > 30) && (
                    <li>Stay hydrated and avoid prolonged sun exposure on hot days</li>
                  )}
                  {localForecast.some(d => d.precipitation > 10) && (
                    <li>Carry an umbrella on days with expected precipitation</li>
                  )}
                  {localForecast.some(d => d.wind > 20) && (
                    <li>Secure outdoor items on windy days</li>
                  )}
                  {localForecast.some(d => d.condition.includes('01')) && (
                    <li>Perfect beach weather coming up - don't forget sunscreen!</li>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Data Source */}
      <div className="mt-6 bg-gray-50 rounded-xl p-4 text-center">
        <p className="text-gray-600 text-sm">
          Forecast data provided by <span className="font-medium">OpenWeatherMap</span> • 
          Updated: {new Date().toLocaleTimeString()} • 
          Next update: {new Date(Date.now() + 30 * 60000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
        </p>
      </div>
    </div>
  );
};

export default Forecast;