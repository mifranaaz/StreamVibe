import { Link } from "react-router-dom";
import {
  getShowGenres,
  getShowPoster,
  getShowRating,
  getShowYear,
} from "../utils/showHelpers";

function ShowCard({ show, watchlist = [], onToggleWatchlist }) {
  const isInWatchlist = watchlist.includes(show.id);
  const genresText = getShowGenres(show).slice(0, 2).join(" • ");

  return (
    <article className="show-card">
      <Link to={`/show/${show.id}`} className="show-card-link">
        <img
          src={getShowPoster(show)}
          alt={show.name}
          className="show-poster"
        />

        <div className="show-info">
          <h3>{show.name}</h3>

          <p>
            {getShowYear(show)} | ⭐ {getShowRating(show)}
          </p>

          <p>{genresText}</p>
        </div>
      </Link>

      <div className="show-card-actions">
        <button
          type="button"
          className={`watchlist-btn ${isInWatchlist ? "in-watchlist" : ""}`}
          onClick={() => onToggleWatchlist(show)}
        >
          {isInWatchlist ? "Remove" : "Add to Watchlist"}
        </button>
      </div>
    </article>
  );
}

export default ShowCard;
