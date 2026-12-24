import React from "react";
import { useSelector } from "react-redux";
import MovieList from "../SecondaryContainer/MovieList";

const GptMovieSuggestions = () => {
  const movies = useSelector((store) => store.gpt.movies);

  if (!movies?.length) return null;
  return <MovieList title="Recommended for you" movies={movies} wrap />;
};

export default GptMovieSuggestions;
