
import { useCallback, useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import ShowModal from "./components/ShowModal";
import Footer from "./components/Footer";
import { shows } from "./data/shows";
import "./App.css";

function App() {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedShow, setSelectedShow] = useState(null);
  const [watchlist, setWatchlist] = useState([]);

  const genres = ["All", "Drama", "Comedy", "Sci-Fi", "Action"];

  const searching = searchTerm.trim().length > 0;

  const toggleWatchlist = (showId) => {
    setWatchlist((prev) =>
      prev.includes(showId)
        ? prev.filter((id) => id !== showId)
        : [...prev, showId]
    );
  };

  const handleCloseModal = useCallback(() => {
    setSelectedShow(null);
  }, []);

  const watchlistShows = watchlist
    .map((id) => shows.find((show) => show.id === id))
    .filter(Boolean);

  // Filter shows by genre and search text
  const filteredShows = shows.filter((show) => {
    const matchesGenre =
      selectedGenre === "All" || show.genre === selectedGenre;

    const matchesSearch = show.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    return matchesGenre && matchesSearch;
  });

  // Existing show categories
  const trendingShows = shows.slice(0, 6);

  const comedyShows = shows.filter(
    (show) => show.genre === "Comedy"
  );

  const actionShows = shows.filter(
    (show) => show.genre === "Action"
  );

  return (
    <div id="home">
      <Navbar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        watchlistCount={watchlistShows.length}
      />

      {!searching && selectedGenre === "All" && <Hero />}

      {/* Genre Filter Buttons */}
      <div className="genre-filters">
        {genres.map((genre) => (
          <button
            key={genre}
            className={selectedGenre === genre ? "active" : ""}
            onClick={() => setSelectedGenre(genre)}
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
          onSelect={setSelectedShow}
          watchlist={watchlist}
          onToggleWatchlist={toggleWatchlist}
          emptyMessage="Your watchlist is empty. Click 'Add to Watchlist' on any show to save it here."
        />
      </div>

      {/* Search and Genre Results */}
      {searching || selectedGenre !== "All" ? (
        filteredShows.length > 0 ? (
          <ShowRow
            title={`Shows (${filteredShows.length})`}
            shows={filteredShows}
            onSelect={setSelectedShow}
            watchlist={watchlist}
            onToggleWatchlist={toggleWatchlist}
          />
        ) : (
          <p className="empty-message">
            No shows found. Try another title or genre.
          </p>
        )
      ) : (
        <>
          <div id="trending">
            <ShowRow
              title="Trending Now"
              shows={trendingShows}
              onSelect={setSelectedShow}
              watchlist={watchlist}
              onToggleWatchlist={toggleWatchlist}
            />
          </div>

          <div id="comedy">
            <ShowRow
              title="Comedy"
              shows={comedyShows}
              onSelect={setSelectedShow}
              watchlist={watchlist}
              onToggleWatchlist={toggleWatchlist}
            />
          </div>

          <div id="action">
            <ShowRow
              title="Action"
              shows={actionShows}
              onSelect={setSelectedShow}
              watchlist={watchlist}
              onToggleWatchlist={toggleWatchlist}
            />
          </div>
        </>
      )}

      {selectedShow && (
        <ShowModal
          show={selectedShow}
          onClose={handleCloseModal}
          watchlist={watchlist}
          onToggleWatchlist={toggleWatchlist}
        />
      )}

      <Footer />
    </div>
  );
}

export default App;
