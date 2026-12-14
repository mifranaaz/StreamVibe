
import { useState } from "react";

function Navbar({ searchTerm, setSearchTerm, watchlistCount = 0 }) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <nav className="navbar">

      <h2 className="logo">STREAMVIBE</h2>

      <ul className="nav-links">
        <li>
          <a href="#home">Home</a>
        </li>
        <li>
          <a href="#trending">Trending</a>
        </li>
        <li>
          <a href="#comedy">Comedy</a>
        </li>
        <li>
          <a href="#action">Action</a>
        </li>
      </ul>

      <div className="nav-icons">

        {searchOpen && (
          <input
            type="text"
            placeholder="Search shows..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        )}

        <button
          className="icon-button"
          onClick={() => setSearchOpen(!searchOpen)}
          aria-label="Toggle search"
        >
          🔍
        </button>

        <a href="#watchlist" className="nav-watchlist">
          Watchlist ({watchlistCount})
        </a>

        <span>👤</span>

      </div>

    </nav>
  );
}

export default Navbar;
