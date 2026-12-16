import { useEffect, useRef, useState } from "react";
import { Link, Route, Routes, useLocation, useNavigate } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import ShowPage from "./components/ShowPage";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryCount, setRetryCount] = useState(0);

  const [selectedGenre, setSelectedGenre] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  const [watchlist, setWatchlist] = useState([]);
  const [savedShowMap, setSavedShowMap] = useState({});

  const searchAbortRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const genres = [
    "All",
    "Drama",
    "Comedy",
    "Science-Fiction",
    "Action",
    "Thriller",
    "Crime",
  ];

  useEffect(() => {
    const controller = new AbortController();

    async function fetchShows() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch("https://api.tvmaze.com/shows", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch shows (HTTP ${response.status}).`);
        }

        const data = await response.json();
        setShows(Array.isArray(data) ? data : []);
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(
          err.message || "Unable to load shows from TVMaze. Please try again."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchShows();
    return () => controller.abort();
  }, [retryCount]);

  useEffect(() => {
    if (location.pathname !== "/") {
      window.scrollTo(0, 0);
      return;
    }

    if (location.hash) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  }, [location.pathname, location.hash, loading]);

  const clearSearch = () => {
    if (searchAbortRef.current) {
      searchAbortRef.current.abort();
    }
    setSearchTerm("");
    setSubmittedQuery("");
    setSearchResults([]);
    setSearchError(null);
    setSearchLoading(false);
    setHasSearched(false);
  };

  const resetHome = () => {
    clearSearch();
    setSelectedGenre("All");
  };

  const handleSearchSubmit = async (event) => {
    event.preventDefault();
    const trimmed = searchTerm.trim();

    if (location.pathname !== "/") {
      navigate("/");
    }

    if (!trimmed) {
      clearSearch();
      return;
    }

    if (searchAbortRef.current) {
      searchAbortRef.current.abort();
    }
    const controller = new AbortController();
    searchAbortRef.current = controller;

    setHasSearched(true);
    setSubmittedQuery(trimmed);
    setSearchLoading(true);
    setSearchError(null);

    try {
      const response = await fetch(
        `https://api.tvmaze.com/search/shows?q=${encodeURIComponent(trimmed)}`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error(`Search failed (HTTP ${response.status}).`);
      }

      const data = await response.json();
      const extractedShows = Array.isArray(data)
        ? data.map((item) => item?.show).filter(Boolean)
        : [];
      setSearchResults(extractedShows);
    } catch (err) {
      if (err.name === "AbortError") return;
      setSearchError(err.message || "Search request failed. Please try again.");
      setSearchResults([]);
    } finally {
      if (!controller.signal.aborted) {
        setSearchLoading(false);
      }
    }
  };

  const handleGenreSelect = (genre) => {
    setHasSearched(false);
    setSearchError(null);
    setSelectedGenre(genre);
  };

  const toggleWatchlist = (showOrId) => {
    const showObj =
      typeof showOrId === "object" && showOrId !== null ? showOrId : null;
    const showId = showObj ? showObj.id : showOrId;
    if (showId == null) return;

    if (showObj) {
      setSavedShowMap((prev) => ({ ...prev, [showId]: showObj }));
    }

    setWatchlist((prev) =>
      prev.includes(showId)
        ? prev.filter((id) => id !== showId)
        : [...prev, showId]
    );
  };

  const watchlistShows = watchlist
    .map(
      (id) =>
        savedShowMap[id] ||
        shows.find((show) => show.id === id) ||
        searchResults.find((show) => show.id === id)
    )
    .filter(Boolean);

  const genreShows =
    selectedGenre === "All"
      ? shows
      : shows.filter((show) => show.genres?.includes(selectedGenre));

  const trendingShows = shows.slice(0, 12);
  const dramaShows = shows
    .filter((show) => show.genres?.includes("Drama"))
    .slice(0, 15);
  const comedyShows = shows
    .filter((show) => show.genres?.includes("Comedy"))
    .slice(0, 15);
  const actionShows = shows
    .filter((show) => show.genres?.includes("Action"))
    .slice(0, 15);

  const renderHomeContent = () => {
    if (loading) {
      return (
        <p className="status-message loading-message" role="status">
          Loading shows from TVMaze...
        </p>
      );
    }

    if (error && !hasSearched) {
      return (
        <div className="status-message error-message" role="alert">
          <p>{error}</p>
          <button
            type="button"
            className="retry-btn"
            onClick={() => setRetryCount((c) => c + 1)}
          >
            Try Again
          </button>
        </div>
      );
    }

    return (
      <>
        {!hasSearched && selectedGenre === "All" && <Hero />}

        {/* Genre Filter Buttons */}
        <div className="genre-filters">
          {genres.map((genre) => (
            <button
              key={genre}
              type="button"
              className={!hasSearched && selectedGenre === genre ? "active" : ""}
              onClick={() => handleGenreSelect(genre)}
            >
              {genre}
            </button>
          ))}
        </div>

        {/* My Watchlist Row */}
        <div id="watchlist">
          <ShowRow
            title="My Watchlist"
            shows={watchlistShows}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
            emptyMessage="Your watchlist is empty. Click 'Add to Watchlist' on any show to save it here."
          />
        </div>

        {/* Live Search Results or Genre / Category Rows */}
        {hasSearched ? (
          <div className="search-results-section">
            <div className="search-results-bar">
              <button
                type="button"
                className="clear-search-btn"
                onClick={clearSearch}
              >
                Clear Search
              </button>
            </div>

            {searchLoading ? (
              <p className="status-message loading-message" role="status">
                Searching for "{submittedQuery}"...
              </p>
            ) : searchError ? (
              <div className="status-message error-message" role="alert">
                <p>{searchError}</p>
              </div>
            ) : searchResults.length > 0 ? (
              <ShowRow
                title={`Search Results for "${submittedQuery}" (${searchResults.length})`}
                shows={searchResults}
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />
            ) : (
              <p className="empty-message">
                No shows found for "{submittedQuery}". Try another title.
              </p>
            )}
          </div>
        ) : selectedGenre !== "All" ? (
          genreShows.length > 0 ? (
            <ShowRow
              title={`${selectedGenre} Shows (${genreShows.length})`}
              shows={genreShows}
              watchlist={watchlist}
              onToggleWatchlist={toggleWatchlist}
            />
          ) : (
            <p className="empty-message">
              No shows found in {selectedGenre}. Try another genre.
            </p>
          )
        ) : (
          <>
            <div id="trending">
              <ShowRow
                title="Trending Now"
                shows={trendingShows}
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />
            </div>

            <div id="drama">
              <ShowRow
                title="Drama"
                shows={dramaShows}
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />
            </div>

            <div id="comedy">
              <ShowRow
                title="Comedy"
                shows={comedyShows}
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />
            </div>

            <div id="action">
              <ShowRow
                title="Action"
                shows={actionShows}
                watchlist={watchlist}
                onToggleWatchlist={toggleWatchlist}
              />
            </div>
          </>
        )}
      </>
    );
  };

  return (
    <div id="home">
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        onSearchSubmit={handleSearchSubmit}
        onResetHome={resetHome}
        watchlistCount={watchlistShows.length}
      />

      <Routes>
        <Route path="/" element={renderHomeContent()} />
        <Route
          path="/show/:id"
          element={
            <ShowPage
              watchlist={watchlist}
              onToggleWatchlist={toggleWatchlist}
            />
          }
        />
        <Route
          path="*"
          element={
            <div className="status-message error-message">
              <p>Page not found.</p>
              <Link to="/" className="back-link">
                ← Back to Home
              </Link>
            </div>
          }
        />
      </Routes>

      <Footer onResetHome={resetHome} />
    </div>
  );
}

export default App;
