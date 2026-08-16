import { Link } from "react-router-dom";
import MapIllustration from "./MapIllustration";

function Hero() {
  return (
    <section className="ld-hero">
      <div className="orb orb1" />
      <div className="orb orb2" />
      <div className="orb orb3" />

      {/* Left content */}
      <div className="hero-left">
        <div className="hero-badge">
          <span className="badge-dot" />
          Live tracking active
        </div>

        <h1>
          Find shops near you
          <br />
          <span className="gradient-text">open right now</span>
        </h1>

        <p className="hero-sub">
          Discover nearby shops and real-time availability instantly. No more
          wasted trips.
        </p>

        {/* CTA buttons */}
        <div className="hero-btns">
          <Link to="/map" className="btn-primary">
            🗺 Explore Map
          </Link>
          <Link to="/create-shop" className="btn-ghost">
            ＋ Add Shop
          </Link>
        </div>
      </div>

      {/* Right — map card */}
      <div className="hero-right">
        <MapIllustration />
      </div>
    </section>
  );
}

export default Hero;