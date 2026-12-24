import React, { useEffect } from "react";
import GptSearchBar from "./GptSearchBar";
import GptMovieSuggestions from "./GptMovieSuggestions";
import { useGptSearchMovies } from "../../hooks/useGptSearchMovies";

const GptSearchPage = () => {
  const { search, isLoading, message } = useGptSearchMovies();

  // Earlier versions stored the visitor's OpenAI key in the browser. Remove it.
  useEffect(() => {
    localStorage.removeItem("reactflix_gpt_openai_key");
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-950 via-black to-black">
      <div className="p-4">
        <GptSearchBar onSearch={search} disabled={isLoading} />
        <p role="status" className="text-center text-white mt-4">
          {isLoading ? "Finding movies..." : message}
        </p>
      </div>
      <GptMovieSuggestions />
    </div>
  );
};

export default GptSearchPage;
