import { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import WeatherDetails from './components/WeatherDetails';
import ForecastCard from './components/ForecastCard';
import WeatherAnimations from './components/WeatherAnimations';
import { fetchWeather, fetchForecast, fetchWeatherByCoords, fetchForecastByCoords, getBackgroundGradient } from './services/weatherApi';
import './App.css';

function App() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [bgGradient, setBgGradient] = useState('linear-gradient(135deg, #667eea 0%, #764ba2 100%)');

  const handleSearch = async (city) => {
    setIsLoading(true);
    setError('');
    try {
      const [weatherData, forecastData] = await Promise.all([
        fetchWeather(city),
        fetchForecast(city),
      ]);
      setWeather(weatherData);
      setForecast(forecastData);
      const hour = new Date().getHours();
      const isNight = hour < 6 || hour > 19;
      setBgGradient(getBackgroundGradient(weatherData.weather[0].id, isNight, weatherData.weather[0].icon));
    } catch (err) {
      setError(err.message);
      setWeather(null);
      setForecast([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const { latitude, longitude } = position.coords;
          setIsLoading(true);
          try {
            const [weatherData, forecastData] = await Promise.all([
              fetchWeatherByCoords(latitude, longitude),
              fetchForecastByCoords(latitude, longitude),
            ]);
            setWeather(weatherData);
            setForecast(forecastData);
            const hour = new Date().getHours();
            const isNight = hour < 6 || hour > 19;
            setBgGradient(getBackgroundGradient(weatherData.weather[0].id, isNight, weatherData.weather[0].icon));
          } catch {
            handleSearch('London');
          } finally {
            setIsLoading(false);
          }
        },
        () => {
          handleSearch('London');
        }
      );
    } else {
      handleSearch('London');
    }
  }, []);

  return (
    <div className="app" style={{ background: bgGradient }}>
      {weather && <WeatherAnimations weatherId={weather.weather[0].id} icon={weather.weather[0].icon} />}

      <div className="app-container">
        <header className="app-header">
          <div className="logo">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="32" height="32">
              <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
            </svg>
            <h1>Weather</h1>
          </div>
          <p className="tagline">Beautiful weather at your fingertips</p>
        </header>

        <SearchBar onSearch={handleSearch} isLoading={isLoading} />

        {error && (
          <div className="error-message glass-card">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
              <circle cx="12" cy="12" r="10" />
              <line x1="15" y1="9" x2="9" y2="15" />
              <line x1="9" y1="9" x2="15" y2="15" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        {weather && !isLoading && (
          <main className="weather-content">
            <WeatherCard weather={weather} />
            <WeatherDetails weather={weather} />
            <ForecastCard forecast={forecast} />
          </main>
        )}

        {isLoading && (
          <div className="loading-state">
            <div className="loading-spinner" />
            <p>Fetching weather data...</p>
          </div>
        )}

        <footer className="app-footer">
          <p>Powered by OpenWeatherMap &bull; Built with React</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
