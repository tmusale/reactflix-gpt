import React from "react";
import { useSelector } from "react-redux";
import MovieList from "./MovieList";

function SecondaryContainer() {
  const movies = useSelector((store) => store.movies);

  return (
    <div className="bg-ink pb-8">
      {/***
       * MovieList - Popular
       * MovieList - Now Playing
       * MovieList - Trending
       * MovieList - Horror
       */}
      <div className="relative z-20 md:-mt-10">
        {movies.hasError && (
          <p role="alert" className="page-x py-4">
            Some movies could not be loaded. Refresh to try again.
          </p>
        )}
        <MovieList
          title="Now Playing Movies"
          movies={movies.nowPlayingMovies}
        />
        <MovieList title="Top Rated" movies={movies.topRatedMovies} />
        <MovieList title="Popular" movies={movies.popularMovies} />
        <MovieList title="Upcoming" movies={movies.upcomingMovies} />
      </div>
    </div>
  );
}

export default SecondaryContainer;
