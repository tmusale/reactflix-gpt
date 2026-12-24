import React from "react";
import MovieCard from "./MovieCard";

// Rows scroll sideways by default; with wrap, cards form an even grid.
const MovieList = ({ title, movies, wrap = false }) => {
  return (
    <section className="page-x py-3">
      <h2 className="text-lg md:text-xl font-semibold">{title}</h2>
      <div
        className={
          wrap
            ? "grid grid-cols-[repeat(auto-fill,minmax(8.5rem,1fr))] gap-4 py-3"
            : // The negative margin and padding leave room for the hover zoom.
              "no-scrollbar -mx-2 flex gap-3 overflow-x-auto px-2 py-3"
        }
      >
        {!movies &&
          Array.from({ length: 8 }, (_, index) => (
            <div key={index} className="aspect-[2/3] w-32 shrink-0 animate-pulse rounded-lg bg-white/5 md:w-44" />
          ))}
        {movies?.map((movie) => (
          <MovieCard
            key={movie.id}
            id={movie.id}
            title={movie.title}
            posterPath={movie.poster_path}
            fluid={wrap}
          />
        ))}
      </div>
    </section>
  );
};

export default MovieList;
