
import { useState } from "react";

function ShowCard({ show }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  return (
    <article className="show-card">
      <div className={`poster-container ${imageLoaded ? "loaded" : ""}`}>
        {!imageLoaded && !imageError && (
          <div className="poster-skeleton"></div>
        )}

        <img
          src={
            imageError
              ? "https://placehold.co/500x750/151515/ffffff?text=StreamVibe"
              : show.poster
          }
          alt={`${show.title} poster`}
          className="show-poster"
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          onError={() => setImageError(true)}
        />

        <div className="poster-overlay">
          <span className="play-icon">▶</span>
          <h3>{show.title}</h3>
          <p>{show.genre} • {show.year}</p>
        </div>
      </div>

      <div className="show-info">
        <h3>{show.title}</h3>
        <p>⭐ {show.rating} | {show.year}</p>
      </div>
    </article>
  );
}

export default ShowCard;
