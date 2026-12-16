import { Link } from "react-router-dom";

function Navbar({
  searchTerm,
  setSearchTerm,
  onSearchSubmit,
  onResetHome,
  watchlistCount = 0,
}) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo" onClick={onResetHome}>
        STREAMVIBE
      </Link>

      <ul className="nav-links">
        <li>
          <Link to="/" onClick={onResetHome}>
            Home
          </Link>
        </li>
        <li>
          <Link to="/#trending" onClick={onResetHome}>
            Trending
          </Link>
        </li>
        <li>
          <Link to="/#comedy" onClick={onResetHome}>
            Comedy
          </Link>
        </li>
        <li>
          <Link to="/#action" onClick={onResetHome}>
            Action
          </Link>
        </li>
      </ul>

      <div className="nav-icons">
        <form className="search-form" onSubmit={onSearchSubmit}>
          <input
            type="search"
            placeholder="Search shows..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
            aria-label="Search shows"
          />
          <button
            type="submit"
            className="icon-button"
            aria-label="Search"
          >
            🔍
          </button>
        </form>

        <Link to="/#watchlist" className="nav-watchlist">
          Watchlist ({watchlistCount})
        </Link>

        <span>👤</span>
      </div>
    </nav>
  );
}

export default Navbar;
