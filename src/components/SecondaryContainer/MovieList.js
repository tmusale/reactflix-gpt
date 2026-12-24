import React from "react";
import MovieCard from "./MovieCard";

// Rows scroll sideways by default; with wrap, cards flow onto new lines.
const MovieList = ({ title, movies, wrap = false }) => {
  return (
    <div className="px-6">
      <h1 className="text-lg md:text-3xl py-2 text-white">{title}</h1>
      <div className={wrap ? "" : "flex overflow-x-scroll"}>
        <div className={wrap ? "flex flex-wrap gap-y-4" : "flex"}>
          {movies?.map((movie) => (
            <MovieCard key={movie.id} posterPath={movie.poster_path} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default MovieList;
