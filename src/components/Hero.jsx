
function Hero() {
  return (
    <section className="hero">

      {/* Left Side - Featured Show */}
      <div className="hero-content">

        <p className="hero-label">STREAMVIBE ORIGINAL</p>

        <h1>The Dark Horizon</h1>

        <p className="hero-meta">
          Action • Adventure • 2025 • ⭐ 8.9
        </p>

        <p className="hero-description">
          When the world falls into darkness,
          one hero must rise to uncover the truth
          and save humanity from an unknown threat.
        </p>

        <button className="watch-btn">
          ▶ Watch Now
        </button>

      </div>

      {/* Right Side - Video Player */}
      <div className="hero-video">

        <video controls>
          <source src="/videos/trailer.mp4" type="video/mp4" />
          Your browser does not support video playback.
        </video>

      </div>

    </section>
  );
}

export default Hero;
