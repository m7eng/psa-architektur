import { Link } from "react-router-dom";
import "./Tile.css";

interface TileProps {
  image: string;
  text: string;
  link: string;
}

function Tile({ image, text, link }: TileProps) {
  return (
    <div className="col-12 col-sm-6 col-lg-4 col-xl-3 p-2">
      <Link to={link} className="tile-link">
        <div className="tile">
          {/* Background image */}
          <div
            className="tile-bg"
            style={{ backgroundImage: `url(${image})` }}
          />

          {/* Gradient overlay */}
          <div className="tile-overlay" />

          {/* Corner accent */}
          <div className="tile-corner" />

          {/* Content */}
          <div className="tile-content">
            <span className="tile-label">{text}</span>
            <span className="tile-arrow">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
          </div>
        </div>
      </Link>
    </div>
  );
}

export default Tile;
