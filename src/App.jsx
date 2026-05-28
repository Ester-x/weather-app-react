import { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import CityDetails from './pages/CityDetails';
import Bookmarks from './pages/Bookmarks';
import cities from './data/cities';
import './App.css';

function App() {
  const location = useLocation();
  const navigate = useNavigate();

  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  const [inputTerm, setInputTerm] = useState('');

  const [activeTab, setActiveTab] = useState(
    location.pathname === '/bookmarks' ? 'bookmarks' : 'cities'
  );

  const toggleBookmark = (cityId) => {
    setBookmarks((prev) =>
      prev.includes(cityId)
        ? prev.filter((id) => id !== cityId)
        : [...prev, cityId]
    );
  };

  const removeFromBookmarks = (cityId) => {
    setBookmarks((prev) => prev.filter((id) => id !== cityId));
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);

    if (tab === 'cities') {
      navigate('/');
    } else {
      navigate('/bookmarks');
    }
  };

  useEffect(() => {
    localStorage.setItem('bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  return (
    <div className="app">
      <header>
        <h1>Albanian Weather App</h1>

        <div className="tabs">
          <button
            className={`tab-button ${activeTab === 'cities' ? 'active' : ''}`}
            onClick={() => handleTabChange('cities')}
          >
            Cities
          </button>
          <button
            className={`tab-button ${activeTab === 'bookmarks' ? 'active' : ''}`}
            onClick={() => handleTabChange('bookmarks')}
          >
            Bookmarks ({bookmarks.length})
          </button>
        </div>

        <div className="search-container">
          <input
            type="text"
            placeholder="Search cities..."
            value={inputTerm}
            onChange={(e) => setInputTerm(e.target.value)}
          />
        </div>
      </header>

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <Dashboard
                cities={cities}
                bookmarks={bookmarks}
                onToggleBookmark={toggleBookmark}
                inputTerm={inputTerm}
              />
            }
          />

          <Route
            path="/bookmarks"
            element={
              <Bookmarks
                bookmarks={bookmarks}
                onToggleBookmark={toggleBookmark}
                removeFromBookmarks={removeFromBookmarks}
                inputTerm={inputTerm}
              />
            }
          />

          <Route
            path="/city/:id"
            element={
              <CityDetails
                cities={cities}
                bookmarks={bookmarks}
                onToggleBookmark={toggleBookmark}
              />
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;



  