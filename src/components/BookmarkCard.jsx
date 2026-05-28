import './BookmarkCard.css';
import { getWeatherDescription, getWeatherIcon } from '../utilities/weatherUtils';

function BookmarkCard({ city, weather, removeFromBookmarks }) {
  if (!weather) return <div className="loading">Loading weather...</div>;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return {
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      date: date.getDate(),
      month: date.toLocaleString('default', { month: 'short' }),
    };
  };

  return (
    <div className="bookmark-card">
      <div className="card-header">
        <h3>{city.name}, {city.country}</h3>
        <button
          className="remove-btn"
          onClick={() => removeFromBookmarks(city.id)}
        >
          Remove
        </button>
      </div>

      <div className="weather-container">
        <div className="current-weather">
          <span className="temperature">{Math.round(weather.current_weather.temperature)}°C</span>
          <span className="weather-icon">{getWeatherIcon(weather.current_weather.weathercode)}</span>
          <p>{getWeatherDescription(weather.current_weather.weathercode)}</p>
        </div>

        <div className="weather-section">
          <h4>Past 7 Days</h4>
          <div className="weather-grid">
            {weather.daily.time.slice(0, 7).map((day, i) => (
              <div key={day} className="weather-card">
                <div className="day">{formatDate(day).day}</div>
                <div className="date">{formatDate(day).date} {formatDate(day).month}</div>
                <div className="weather-icon">{getWeatherIcon(weather.daily.weathercode[i])}</div>
                <div className="temps">
                  <span className="max">{Math.round(weather.daily.temperature_2m_max[i])}°</span>
                  <span className="min">{Math.round(weather.daily.temperature_2m_min[i])}°</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="weather-section">
          <h4>7-Day Forecast</h4>
          <div className="weather-grid">
            {weather.daily.time.slice(7, 14).map((day, i) => (
              <div key={day} className="weather-card">
                <div className="day">{formatDate(day).day}</div>
                <div className="date">{formatDate(day).date} {formatDate(day).month}</div>
                <div className="weather-icon">{getWeatherIcon(weather.daily.weathercode[i + 7])}</div>
                <div className="temps">
                  <span className="max">{Math.round(weather.daily.temperature_2m_max[i + 7])}°</span>
                  <span className="min">{Math.round(weather.daily.temperature_2m_min[i + 7])}°</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default BookmarkCard;
