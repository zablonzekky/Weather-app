import React from 'react';

const About = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 rounded-2xl shadow-lg">
      <div className="text-center mb-10">
        <h1 className="text-3xl md:text-4xl font-bold text-sky-600 mb-2">🌦️ About WeatherSphere</h1>
        <div className="w-24 h-1 bg-gradient-to-r from-sky-400 to-teal-400 mx-auto rounded-full"></div>
      </div>

      <div className="space-y-6 text-gray-700">
        <p className="text-lg leading-relaxed">
          WeatherSphere is your comprehensive weather companion, delivering accurate real-time forecasts, 
          historical data analysis, and beautiful weather visualizations powered by the OpenWeatherMap API.
        </p>
        
        <div className="bg-sky-50 p-6 rounded-xl border border-sky-100">
          <h2 className="text-xl font-semibold text-sky-700 mb-3 flex items-center">
            <span className="mr-2">✨</span> Key Features
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {[
              'Real-time weather conditions',
              '5-day detailed forecast',
              'Historical weather analytics',
              'Interactive data visualization',
              'Hourly temperature/precipitation charts',
              'Wind speed/direction mapping',
              'Humidity and pressure metrics',
              'Location-based search'
            ].map((feature, index) => (
              <li key={index} className="flex items-start">
                <span className="text-teal-500 mr-2">✓</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="border-t border-b border-gray-200 py-6">
          <h2 className="text-xl font-semibold text-sky-700 mb-3 flex items-center">
            <span className="mr-2">⚙️</span> Technical Details
          </h2>
          <div className="flex flex-wrap gap-4">
            <div className="tech-badge">React 18</div>
            <div className="tech-badge">Tailwind CSS</div>
            <div className="tech-badge">OpenWeatherMap API</div>
            <div className="tech-badge">Recharts</div>
            <div className="tech-badge">Geolocation API</div>
          </div>
        </div>

        <div className="bg-amber-50 p-5 rounded-xl">
          <h2 className="text-xl font-semibold text-amber-700 mb-3 flex items-center">
            <span className="mr-2">📡</span> Data Source
          </h2>
          <p>
            All weather data is provided by 
            <a 
              href="https://openweathermap.org" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-amber-600 hover:text-amber-800 underline font-medium ml-1"
            >
              OpenWeatherMap
            </a>
            , offering global coverage with over 200,000+ cities. Data is updated every 10 minutes for 
            real-time accuracy.
          </p>
        </div>

        <div className="text-center pt-4">
          <p className="italic text-gray-500">
            "WeatherSphere brings clarity to atmospheric conditions, helping you plan better."
          </p>
          <p className="mt-6 text-gray-600">
            Have feedback? Contact us at support@weathersphere.app
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;