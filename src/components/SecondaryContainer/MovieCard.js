import React from "react";
import { Link } from "react-router-dom";
import { IMG_CDN_URL } from "../../utils/constants";

function MovieCard({ id, title, posterPath, fluid }) {
  if (!posterPath) return null;
  return (
    <div className={fluid ? "w-full" : "w-32 md:w-44 shrink-0"}>
      <Link
        to={`/movie/${id}`}
        aria-label={title}
        className="block aspect-[2/3] overflow-hidden rounded-lg bg-white/5 ring-1 ring-white/10 transition duration-200 hover:scale-105 hover:ring-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        <img
          className="h-full w-full object-cover"
          loading="lazy"
          alt={title}
          src={IMG_CDN_URL + posterPath}
        />
      </Link>
    </div>
  );
}

export default MovieCard;
