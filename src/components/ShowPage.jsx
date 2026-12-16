import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  getCastImage,
  getShowGenres,
  getShowPoster,
  getShowRating,
  getShowYear,
  stripHtml,
} from "../utils/showHelpers";

function ShowPage({ watchlist = [], onToggleWatchlist }) {
  const { id } = useParams();
  const [show, setShow] = useState(null);
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchShowDetails() {
      setLoading(true);
      setError(null);
      setShow(null);
      setCast([]);

      try {
        const showResponse = await fetch(
          `https://api.tvmaze.com/shows/${id}`,
          { signal: controller.signal }
        );

        if (!showResponse.ok) {
          throw new Error(`Could not load show details (HTTP ${showResponse.status}).`);
        }

        const showData = await showResponse.json();
        setShow(showData);

        try {
          const castResponse = await fetch(
            `https://api.tvmaze.com/shows/${id}/cast`,
            { signal: controller.signal }
          );
          if (castResponse.ok) {
            const castData = await castResponse.json();
            setCast(Array.isArray(castData) ? castData : []);
          }
        } catch (castErr) {
          if (castErr.name === "AbortError") throw castErr;
          // Cast is optional stretch data; keep show page usable if cast fails
        }
      } catch (err) {
        if (err.name === "AbortError") return;
        setError(err.message || "Failed to load show details.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchShowDetails();
    return () => controller.abort();
  }, [id]);

  if (loading) {
    return (
      <main className="show-page">
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>
        <p className="status-message loading-message" role="status">
          Loading show details...
        </p>
      </main>
    );
  }

  if (error || !show) {
    return (
      <main className="show-page">
        <Link to="/" className="back-link">
          ← Back to Home
        </Link>
        <div className="status-message error-message" role="alert">
          <p>{error || "Show not found."}</p>
        </div>
      </main>
    );
  }

  const isInWatchlist = watchlist.includes(show.id);
  const genres = getShowGenres(show);
  const summaryText = stripHtml(show.summary) || "No summary available for this show.";

  return (
    <main className="show-page">
      <Link to="/" className="back-link">
        ← Back to Home
      </Link>

      <section className="show-page-hero">
        <img
          src={getShowPoster(show, true)}
          alt={show.name}
          className="show-page-poster"
        />

        <div className="show-page-info">
          <div className="show-page-genres">
            {genres.map((genre) => (
              <span key={genre} className="genre-badge">
                {genre}
              </span>
            ))}
          </div>

          <h1>{show.name}</h1>

          <p className="show-page-meta">
            <span>{getShowYear(show)}</span>
            <span>•</span>
            <span>⭐ {getShowRating(show)}</span>
            {show.status && (
              <>
                <span>•</span>
                <span>{show.status}</span>
              </>
            )}
          </p>

          <p className="show-page-summary">{summaryText}</p>

          <div className="show-page-actions">
            <button
              type="button"
              className={`watchlist-btn ${isInWatchlist ? "in-watchlist" : ""}`}
              onClick={() => onToggleWatchlist(show)}
            >
              {isInWatchlist ? "Remove" : "Add to Watchlist"}
            </button>
          </div>
        </div>
      </section>

      <section className="cast-section">
        <h2>Cast</h2>
        {cast.length > 0 ? (
          <div className="cast-grid">
            {cast.slice(0, 12).map((member, index) => (
              <article
                key={`${member.person?.id ?? "person"}-${member.character?.id ?? index}`}
                className="cast-card"
              >
                <img
                  src={getCastImage(member)}
                  alt={member.person?.name || "Cast member"}
                  className="cast-avatar"
                />
                <div className="cast-info">
                  <h3>{member.person?.name || "Unknown Actor"}</h3>
                  <p>as {member.character?.name || "Unknown Character"}</p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <p className="watchlist-empty">No cast information available.</p>
        )}
      </section>
    </main>
  );
}

export default ShowPage;
