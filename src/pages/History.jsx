import React, { useContext, useEffect, useState } from 'react';
import { useWeather } from '../context/WeatherContext';
import { LineChart, BarChart, AreaChart, Line, Bar, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';

const History = () => {
  const { history, currentWeather, unitSystem, loading, error, searchLocation } = useWeather();
  const [timeRange, setTimeRange] = useState('30d');
  const [historicalData, setHistoricalData] = useState([]);
  const [statsSummary, setStatsSummary] = useState(null);

  // Transform historical data for display
  useEffect(() => {
    if (history && history.hourly) {
      // Filter data based on selected time range
      let dataPoints;
      switch(timeRange) {
        case '7d':
          dataPoints = history.hourly.slice(0, 7 * 24); // 7 days * 24 hours
          break;
        case '30d':
          dataPoints = history.hourly.filter((_, index) => index % 24 === 0).slice(0, 30); // Daily points for 30 days
          break;
        case '90d':
          dataPoints = history.hourly.filter((_, index) => index % 72 === 0).slice(0, 30); // Every 3 days for 90 days
          break;
        default:
          dataPoints = history.hourly.slice(0, 24); // Default to 1 day
      }

      // Format data for charts
      const formattedData = dataPoints.map(item => ({
        date: new Date(item.dt * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        temp: Math.round(item.temp),
        humidity: item.humidity,
        rain: item.rain ? item.rain['1h'] || 0 : 0,
        wind: Math.round(item.wind_speed),
        pressure: item.pressure
      }));

      setHistoricalData(formattedData);

      // Calculate summary stats
      if (formattedData.length > 0) {
        const temps = formattedData.map(d => d.temp);
        const rains = formattedData.map(d => d.rain);
        const winds = formattedData.map(d => d.wind);
        const humidities = formattedData.map(d => d.humidity);
        
        setStatsSummary({
          avgTemp: Math.round(temps.reduce((a, b) => a + b, 0) / temps.length),
          maxTemp: Math.max(...temps),
          minTemp: Math.min(...temps),
          totalRain: Math.round(rains.reduce((a, b) => a + b, 0) * 10) / 10,
          maxWind: Math.max(...winds),
          avgHumidity: Math.round(humidities.reduce((a, b) => a + b, 0) / humidities.length)
        });
      }
    }
  }, [history, timeRange]);

  // Automatically fetch historical data when current weather changes
  useEffect(() => {
    if (currentWeather && !history) {
      searchLocation(currentWeather.name);
    }
  }, [currentWeather, history, searchLocation]);

  return (
    <div className="max-w-6xl mx-auto p-4">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-2xl shadow-xl p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-white">📊 Historical Weather Data</h1>
            <p className="text-blue-100 mt-2 max-w-3xl">
              Explore past weather patterns for {currentWeather?.name || 'your location'}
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
      
      {loading && (
        <div className="flex justify-center my-12">
          <LoadingSpinner size="large" />
        </div>
      )}

      {error && <ErrorAlert message={error} />}

      {!loading && !error && historicalData.length > 0 && statsSummary && (
        <>
          {/* Stats Summary */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 p-6 border-b bg-gray-50 rounded-xl mb-6">
            {[
              { label: 'Avg Temp', value: `${statsSummary.avgTemp}°`, icon: '🌡️' },
              { label: 'High Temp', value: `${statsSummary.maxTemp}°`, icon: '🔥' },
              { label: 'Low Temp', value: `${statsSummary.minTemp}°`, icon: '❄️' },
              { label: 'Total Rain', value: `${statsSummary.totalRain}mm`, icon: '💧' },
              { label: 'Max Wind', value: `${statsSummary.maxWind} ${unitSystem === 'metric' ? 'km/h' : 'mph'}`, icon: '💨' },
              { label: 'Avg Humidity', value: `${statsSummary.avgHumidity}%`, icon: '💦' },
            ].map((stat, index) => (
              <div key={index} className="bg-white rounded-xl p-4 text-center shadow-sm">
                <div className="text-2xl mb-1">{stat.icon}</div>
                <div className="text-gray-500 text-sm">{stat.label}</div>
                <div className="font-bold text-lg">{stat.value}</div>
              </div>
            ))}
          </div>
          
          {/* Charts Section */}
          <div className="p-6 bg-white rounded-2xl shadow-xl mb-6">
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
                      <YAxis unit={unitSystem === 'metric' ? '°C' : '°F'} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'white', borderRadius: '8px' }} 
                        formatter={(value) => [`${value}${unitSystem === 'metric' ? '°C' : '°F'}`, 'Temperature']}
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
                      <YAxis unit={unitSystem === 'metric' ? 'km/h' : 'mph'} />
                      <Tooltip 
                        contentStyle={{ backgroundColor: 'white', borderRadius: '8px' }}
                        formatter={(value) => [`${value} ${unitSystem === 'metric' ? 'km/h' : 'mph'}`, 'Wind Speed']}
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
          
          {/* Insights */}
          <div className="mt-6 bg-white rounded-2xl shadow-xl p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="mr-2">🔍</span> Historical Insights
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
                <h3 className="font-semibold text-blue-700 mb-2">Temperature Analysis</h3>
                <p className="text-gray-600">
                  Over the past {timeRange}, temperatures ranged from {statsSummary.minTemp}° to {statsSummary.maxTemp}°, 
                  averaging {statsSummary.avgTemp}°. This is {statsSummary.avgTemp > 20 ? 'above' : 'below'} the seasonal average.
                </p>
              </div>
              <div className="bg-green-50 border border-green-100 rounded-xl p-4">
                <h3 className="font-semibold text-green-700 mb-2">Precipitation Patterns</h3>
                <p className="text-gray-600">
                  Total rainfall was {statsSummary.totalRain}mm, with the heaviest precipitation occurring on 
                  {historicalData.reduce((max, item) => item.rain > max.rain ? item : historicalData[0]).date}.
                </p>
              </div>
              <div className="bg-purple-50 border border-purple-100 rounded-xl p-4">
                <h3 className="font-semibold text-purple-700 mb-2">Wind Trends</h3>
                <p className="text-gray-600">
                  Wind speeds peaked at {statsSummary.maxWind} {unitSystem === 'metric' ? 'km/h' : 'mph'}, 
                  with higher winds typically occurring in the afternoons.
                </p>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Data Source */}
      <div className="mt-6 bg-gray-50 rounded-xl p-4 text-center">
        <p className="text-gray-600 text-sm">
          Historical data provided by OpenWeatherMap • 
          Time period: {timeRange} • 
          Last updated: {new Date().toLocaleDateString()}
        </p>
      </div>
    </div>
  );
};

export default History;