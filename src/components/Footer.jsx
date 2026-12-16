import { Link } from "react-router-dom";

function Footer({ onResetHome }) {
  return (
    <footer className="footer">
      <h2 className="logo">STREAMVIBE</h2>

      <p>Your world of entertainment, all in one place.</p>

      <div className="footer-links">
        <Link to="/" onClick={onResetHome}>
          Home
        </Link>
        <Link to="/#trending" onClick={onResetHome}>
          Trending
        </Link>
        <Link to="/#comedy" onClick={onResetHome}>
          Comedy
        </Link>
        <Link to="/#action" onClick={onResetHome}>
          Action
        </Link>
      </div>

      <p className="copyright">© 2026 StreamVibe. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
