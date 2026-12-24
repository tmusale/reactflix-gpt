import { faInfoCircle, faPlay } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import { Link } from "react-router-dom";

function VideoTitle({ movieId, title, overview }) {
  return (
    <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink via-ink/20 to-transparent">
      <div className="page-x pb-6 md:pb-20">
        <h1 className="max-w-2xl text-2xl md:text-5xl font-extrabold tracking-tight drop-shadow-lg">
          {title}
        </h1>
        <p className="mt-4 hidden max-w-xl text-base text-gray-200 drop-shadow md:line-clamp-3">
          {overview}
        </p>
        <div className="mt-4 flex gap-3">
          <Link to={`/movie/${movieId}`} className="btn-light px-6">
            <FontAwesomeIcon icon={faPlay} /> Play
          </Link>
          <Link to={`/movie/${movieId}`} className="btn-glass px-6">
            <FontAwesomeIcon icon={faInfoCircle} /> More Info
          </Link>
        </div>
      </div>
    </div>
  );
}

export default VideoTitle;
