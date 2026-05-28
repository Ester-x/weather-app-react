import BookmarkCard from "../components/BookmarkCard";
import cities from '../data/cities';
import { fetchFullWeather } from '../services/weatherServices';
import { useEffect, useState } from 'react';

function Bookmarks({ bookmarks, removeFromBookmarks, inputTerm }) {
  const [weatherMap, setWeatherMap] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadWeather = async () => {
      const map = {};
      for (let city of cities.filter(c => bookmarks.includes(c.id))) {
        try {
          const data = await fetchFullWeather(city.lat, city.lon);
          if (data) map[city.id] = data;
        } catch (err) {
          console.error(err);
        }
      }
      setWeatherMap(map);
      setLoading(false);
    };
    loadWeather();
  }, [bookmarks]);

  const filtered = cities.filter(c =>
    bookmarks.includes(c.id) && c.name.toLowerCase().includes(inputTerm.toLowerCase())
  );

  if (loading) return <p>Loading bookmarked cities...</p>;
  if (filtered.length === 0) return <p>No bookmarked cities.</p>;

  return (
    <div className="bookmarks-section">
      {filtered.map(city => (
        <BookmarkCard
          key={city.id}
          city={city}
          weather={weatherMap[city.id]}
          removeFromBookmarks={removeFromBookmarks}
        />
      ))}
    </div>
  );
}

export default Bookmarks;
