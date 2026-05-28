import { useNavigate } from 'react-router-dom';
import './CityCard.css';

function CityCard({ city, weather, isBookmarked, onToggleBookmark }) {
  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/city/${city.id}`);
  };

  const handleBookmarkClick = () => {
    onToggleBookmark(city.id);
  };

  return (
    <div className="city-card" onClick={handleCardClick} style={{ cursor: 'pointer' }}>
      <div className="city-header">
        <h3 className="city-name">
          {city.name}, {city.country}
        </h3>
        <button
          className={`bookmark-btn ${isBookmarked ? 'bookmarked' : ''}`}
          onClick={(e) => {
            e.stopPropagation(); // prevent card click when clicking bookmark
            handleBookmarkClick();
          }}
          aria-label={isBookmarked ? 'Remove from bookmarks' : 'Add to bookmarks'}
        >
          {isBookmarked ? '★' : '☆'}
        </button>
      </div>

      {weather && (
        <div className="weather-info">
          <span className="temperature">{Math.round(weather.temperature)}°C</span>
          <span className="weather-icon">{weather.icon}</span>
        </div>
      )}
    </div>
  );
}

export default CityCard;
