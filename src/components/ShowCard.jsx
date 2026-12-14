
function ShowCard({ show, onSelect, watchlist = [], onToggleWatchlist }) {
  const isInWatchlist = watchlist.includes(show.id);

  return (
    <article
      className="show-card"
      onClick={() => onSelect(show)}
    >
      <img
        src={show.poster}
        alt={show.title}
        className="show-poster"
      />

      <div className="show-info">
        <h3>{show.title}</h3>

        <p>
          {show.year} | ⭐ {show.rating}
        </p>

        <p>{show.genre}</p>

        <button
          type="button"
          className={`watchlist-btn ${isInWatchlist ? "in-watchlist" : ""}`}
          onClick={(event) => {
            event.stopPropagation();
            onToggleWatchlist(show.id);
          }}
        >
          {isInWatchlist ? "Remove" : "Add to Watchlist"}
        </button>
      </div>
    </article>
  );
}

export default ShowCard;
