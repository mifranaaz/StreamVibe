
function Navbar() {
  return (
    <nav className="navbar">

      {/* Website Logo */}
      <h2 className="logo">STREAMVIBE</h2>

      {/* Navigation Links */}
      <ul className="nav-links">
        <li>Home</li>
        <li>Movies</li>
        <li>TV Shows</li>
        <li>My List</li>
      </ul>

      {/* Right Side Icons */}
      <div className="nav-icons">
        <span>🔍</span>
        <span>👤</span>
      </div>

    </nav>
  );
}

export default Navbar;
