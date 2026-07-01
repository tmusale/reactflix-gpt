import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utils/constants";
import { addGptMovieResult } from "../utils/gptSlice";
import createOpenAIClient from "../utils/openai";
import getDemoGptResults from "../utils/dummyGptData";

export const useGptSearchMovies = ({ apiKey, useDemo } = {}) => {
  const dispatch = useDispatch();

  const searchMovieTMDB = async (movie) => {
    const response = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${encodeURIComponent(
        movie.trim()
      )}&include_adult=false&page=1`,
      API_OPTIONS
    );
    const data = await response.json();

    return data.results || [];
  };

  const handleGPTSearchClick = async (searchText) => {
    const query = searchText?.current?.value?.trim();
    if (!query) return;

    if (useDemo || !apiKey) {
      const { movieNames, movieResults } = getDemoGptResults(query);
      dispatch(addGptMovieResult({ movieNames, movieResults }));
      return;
    }

    const openaiClient = createOpenAIClient(apiKey);
    const gptQuery =
      "Act as a Movie Recommendation system and suggest some movies for the query : " +
      query +
      ". Only give me names of 5 movies, comma separated like the example result given ahead. Example Result: Robot, Animal, Coolie, Don, Golmaal";

    const gptResults = await openaiClient.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [{ role: "user", content: gptQuery }],
    });

    const rawText = gptResults?.choices?.[0]?.message?.content || "";
    const gptMovies = rawText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    if (!gptMovies.length) {
      const { movieNames, movieResults } = getDemoGptResults(query);
      dispatch(addGptMovieResult({ movieNames, movieResults }));
      return;
    }

    const promiseArray = gptMovies.map((movie) => searchMovieTMDB(movie));
    const tmdbMovieResults = await Promise.all(promiseArray);

    dispatch(
      addGptMovieResult({
        movieNames: gptMovies,
        movieResults: tmdbMovieResults,
      })
    );
  };

  return [handleGPTSearchClick];
};
