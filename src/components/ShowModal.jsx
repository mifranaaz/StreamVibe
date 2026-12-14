import { useEffect } from "react";

function ShowModal({ show, onClose, watchlist = [], onToggleWatchlist }) {
  useEffect(() => {
    if (!show) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [show, onClose]);

  if (!show) return null;

  const isInWatchlist = watchlist.includes(show.id);

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-show-title"
    >
      <div
        className="modal-content"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={show.poster}
          alt={show.title}
          className="modal-poster"
        />

        <div className="modal-details">
          <span className="modal-genre">{show.genre}</span>
          <h2 id="modal-show-title">{show.title}</h2>

          <div className="modal-meta">
            <p>
              <strong>Year:</strong> {show.year}
            </p>
            <p>
              <strong>Rating:</strong> ⭐ {show.rating}
            </p>
            <p>
              <strong>Genre:</strong> {show.genre}
            </p>
          </div>

          <div className="modal-actions">
            <button
              type="button"
              className={`watchlist-btn ${isInWatchlist ? "in-watchlist" : ""}`}
              onClick={() => onToggleWatchlist(show.id)}
            >
              {isInWatchlist ? "Remove" : "Add to Watchlist"}
            </button>

            <button
              type="button"
              className="modal-close-btn"
              onClick={onClose}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ShowModal;
