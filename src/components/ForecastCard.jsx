import WeatherIcon from './WeatherIcon';
import { getWeatherIcon } from '../services/weatherApi';

export default function ForecastCard({ forecast }) {
  if (!forecast || forecast.length === 0) return null;

  return (
    <div className="forecast-section">
      <h3 className="section-title">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="22" height="22">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        5-Day Forecast
      </h3>
      <div className="forecast-grid">
        {forecast.map((day, i) => {
          const icon = getWeatherIcon(day.weather[0].icon);
          const temp = Math.round(day.main.temp);
          const tempMin = Math.round(day.main.temp_min);
          const tempMax = Math.round(day.main.temp_max);
          const dayName = new Date(day.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' });
          const dateStr = new Date(day.dt * 1000).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

          return (
            <div
              key={day.dt}
              className="forecast-card glass-card"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <span className="forecast-day">{dayName}</span>
              <span className="forecast-date">{dateStr}</span>
              <WeatherIcon icon={icon} size={56} />
              <div className="forecast-temps">
                <span className="forecast-high">{tempMax}°</span>
                <span className="forecast-low">{tempMin}°</span>
              </div>
              <span className="forecast-desc">{day.weather[0].main}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
