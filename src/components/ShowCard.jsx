
function ShowCard({ show }) {
  return (
    <div className="show-card">

      {/* Show Poster */}
      <img
        src={show.poster}
        alt={show.title}
        className="show-poster"
      />

      {/* Show Information */}
      <div className="show-info">

        <h3>{show.title}</h3>

        <div className="show-details">
          <span>{show.year}</span>
          <span>⭐ {show.rating}</span>
        </div>

        <p className="show-genre">{show.genre}</p>

      </div>

    </div>
  );
}

export default ShowCard;
