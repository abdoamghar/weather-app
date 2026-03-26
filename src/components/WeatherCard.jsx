import WeatherIcon from './WeatherIcon';
import { getWeatherIcon } from '../services/weatherApi';

export default function WeatherCard({ weather }) {
  if (!weather) return null;

  const icon = getWeatherIcon(weather.weather[0].icon);
  const temp = Math.round(weather.main.temp);
  const feelsLike = Math.round(weather.main.feels_like);
  const date = new Date();
  const timeStr = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
  const dateStr = date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  return (
    <div className="weather-card glass-card">
      <div className="weather-card-top">
        <div className="location-info">
          <h2 className="city-name">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            {weather.name}, {weather.sys.country}
          </h2>
          <p className="date-time">{dateStr} &bull; {timeStr}</p>
        </div>
        <div className="weather-description">
          <span className="weather-condition">{weather.weather[0].description}</span>
        </div>
      </div>

      <div className="weather-card-main">
        <div className="temp-display">
          <WeatherIcon icon={icon} size={120} />
          <div className="temp-info">
            <span className="temperature">{temp}°</span>
            <span className="feels-like">Feels like {feelsLike}°</span>
          </div>
        </div>
      </div>
    </div>
  );
}
