import React from "react";
import { useSelector } from "react-redux";
import MovieList from "../SecondaryContainer/MovieList";

const GptMovieSuggestions = () => {
  const movies = useSelector((store) => store.gpt.movies);

  if (!movies?.length) return null;
  return (
    <div className="p-4 m-4 bg-black text-white rounded-lg opacity-90">
      <MovieList title="Recommended for you" movies={movies} wrap />
    </div>
  );
};

export default GptMovieSuggestions;
