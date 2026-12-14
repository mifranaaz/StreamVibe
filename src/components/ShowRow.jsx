
import ShowCard from "./ShowCard";

function ShowRow({
  title,
  shows,
  onSelect,
  watchlist = [],
  onToggleWatchlist,
  emptyMessage,
}) {
  return (
    <section className="show-row">
      <h2>{title}</h2>

      {shows.length === 0 && emptyMessage ? (
        <p className="watchlist-empty">{emptyMessage}</p>
      ) : (
        <div className="show-list">
          {shows.map((show) => (
            <ShowCard
              key={show.id}
              show={show}
              onSelect={onSelect}
              watchlist={watchlist}
              onToggleWatchlist={onToggleWatchlist}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ShowRow;
