import { useState } from "react";
import { useDispatch } from "react-redux";
import { fetchRecommendations } from "../utils/api";
import { addGptMovieResult } from "../utils/gptSlice";

export const useGptSearchMovies = () => {
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const search = async (searchText) => {
    const query = searchText?.current?.value?.trim();
    if (!query) return;

    setIsLoading(true);
    setMessage("");
    try {
      const { movies } = await fetchRecommendations(query);
      dispatch(addGptMovieResult(movies));
      if (!movies.length) setMessage("No movies found. Try describing a genre or mood.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setIsLoading(false);
    }
  };

  return { search, isLoading, message };
};
