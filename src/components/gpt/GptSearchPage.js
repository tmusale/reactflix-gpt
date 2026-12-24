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
    <main className="min-h-screen bg-gradient-to-b from-red-950/60 via-ink to-ink pb-12 pt-32">
      <div className="page-x">
        <GptSearchBar onSearch={search} disabled={isLoading} />
        <p role="status" className="mt-4 min-h-[1.5rem] text-center text-gray-300">
          {isLoading ? "Finding movies..." : message}
        </p>
      </div>
      <GptMovieSuggestions />
    </main>
  );
};

export default GptSearchPage;
