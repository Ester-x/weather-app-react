import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { fetchFullWeather } from '../services/weatherServices';
import { getWeatherDescription, getWeatherIcon } from '../utilities/weatherUtils';
import './CityDetails.css';

function CityDetails({ city: cityProp, cities, bookmarks, onToggleBookmark, showRemoveButton = false, removeFromBookmarks }) {
  const { id } = useParams();
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const city =
    cityProp || (cities ? cities.find(c => c.id === Number(id)) : null);

  let isBookmarked = false;
if (city && city.id) {
    isBookmarked = bookmarks.includes(city.id);
}

  useEffect(() => {
    if (!city) {
      setLoading(false);
      return;
    }

    const loadWeather = async () => {
      try {
        const data = await fetchFullWeather(city.lat, city.lon);
        if (data) setWeather(data);   //update state with weather data
        else setError('Could not load weather data');
      } catch {
        setError('Failed to load weather data');
      } finally {
        setLoading(false);
      }
    };

    loadWeather();
  }, [city]);

  if (loading) return <div className="loading">Loading weather data...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!city) return <div className="error">City not found</div>;

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return {
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      date: date.getDate(),
      month: date.toLocaleString('default', { month: 'short' })
    };
  };

  return (
    <div className="city-details">
      <div className="city-header">
        <h2>{city.name}, {city.country}</h2>

        <button
  onClick={() => showRemoveButton ? removeFromBookmarks(city.id) : onToggleBookmark(city.id)}
  className={showRemoveButton ? 'remove-btn' : `bookmark-btn ${isBookmarked ? 'bookmarked' : ''}`}
>
  {showRemoveButton
    ? 'Remove from bookmarks'
    : isBookmarked
      ? '★ Bookmarked'
      : '☆ Add to bookmarks'}
</button>

      </div>

      {weather && (
        <div className="weather-container">
          <div className="current-weather">
            <h3>Current Weather</h3>
            <div className="current-temp">
              {Math.round(weather.current_weather.temperature)}°C
              <span className="weather-icon">
                {getWeatherIcon(weather.current_weather.weathercode)}
              </span>
            </div>
            <p>{getWeatherDescription(weather.current_weather.weathercode)}</p>
          </div>

          <div className="weather-section">
            <h3>Past 7 Days</h3>
            <div className="weather-grid">
              {weather.daily.time.slice(0, 7).map((day, index) => (
                <div key={day} className="weather-card">
                  <div className="day">{formatDate(day).day}</div>
                  <div className="date">
                    {formatDate(day).date} {formatDate(day).month}
                  </div>
                  <div className="weather-icon">
                    {getWeatherIcon(weather.daily.weathercode[index])}
                  </div>
                  <div className="temps">
                    <span className="max">{Math.round(weather.daily.temperature_2m_max[index])}°</span>
                    <span className="min">{Math.round(weather.daily.temperature_2m_min[index])}°</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="weather-section">
            <h3>7-Day Forecast</h3>
            <div className="weather-grid">
              {weather.daily.time.slice(7, 14).map((day, index) => (
                <div key={day} className="weather-card">
                  <div className="day">{formatDate(day).day}</div>
                  <div className="date">
                    {formatDate(day).date} {formatDate(day).month}
                  </div>
                  <div className="weather-icon">
                    {getWeatherIcon(weather.daily.weathercode[index + 7])}
                  </div>
                  <div className="temps">
                    <span className="max">{Math.round(weather.daily.temperature_2m_max[index + 7])}°</span>
                    <span className="min">{Math.round(weather.daily.temperature_2m_min[index + 7])}°</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <Link to="/" className="back-link">← Back to cities</Link>
    </div>
  );
}

export default CityDetails;
