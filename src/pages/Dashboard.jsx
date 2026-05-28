import { useState, useEffect } from 'react';
import CityCard from '../components/CityCard';
import cities from '../data/cities';
import { getWeatherDescription, getWeatherIcon } from '../utilities/weatherUtils';
import { fetchFullWeather } from '../services/weatherServices';
import './Dashboard.css';

function Dashboard({ bookmarks, onToggleBookmark, inputTerm }) {
  const [weatherData, setWeatherData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWeather = async () => {
      const dataMap = {};
      for (let city of cities) {
        try {
          const data = await fetchFullWeather(city.lat, city.lon,);
          if (data) {
            dataMap[city.id] = {
              temperature: data.current_weather.temperature,
              description: getWeatherDescription(data.current_weather.weathercode),
              icon: getWeatherIcon(data.current_weather.weathercode),
              time: new Date(data.current_weather.time).toLocaleTimeString(),
            };
          }
        } catch (err) {
          console.error(err);
        }
      }
      setWeatherData(dataMap);
      setLoading(false);
    };

    loadWeather();
  }, []);

  const filteredCities = cities.filter(city =>
    city.name.toLowerCase().includes(inputTerm.toLowerCase())
  );

  if (loading) return <div className="loading">Loading weather data...</div>;

  return (
    <div className="dashboard">
      <h2>Albanian Cities</h2>
      <div className="cities-grid">
        {filteredCities.map(city => (
          <CityCard
            key={city.id}
            city={city}
            weather={weatherData[city.id]}
            isBookmarked={bookmarks.includes(city.id)}
            onToggleBookmark={onToggleBookmark}
          />
        ))}
      </div>
    </div>
  );
}

export default Dashboard;
