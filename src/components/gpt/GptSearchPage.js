import React, { useEffect, useState } from "react";
import GptSearchBar from "./GptSearchBar";
import GptMovieSuggestions from "./GptMovieSuggestions";
import { BG_IMG_URL } from "../../utils/constants";
import { useGptSearchMovies } from "../../hooks/useGptSearchMovies";

const STORAGE_KEY = "reactflix_gpt_openai_key";

const GptSearchPage = () => {
  const [apiKey, setApiKey] = useState("");
  const [mode, setMode] = useState("prompt");
  const [keyInput, setKeyInput] = useState("");

  useEffect(() => {
    const storedKey = localStorage.getItem(STORAGE_KEY);
    if (storedKey) {
      setApiKey(storedKey);
      setMode("api");
    }
  }, []);

  const [handleGPTSearchClick] = useGptSearchMovies({
    apiKey: mode === "api" ? apiKey : null,
    useDemo: mode === "demo",
  });

  const handleUseKey = () => {
    const trimmedKey = keyInput.trim();
    if (!trimmedKey) return;
    localStorage.setItem(STORAGE_KEY, trimmedKey);
    setApiKey(trimmedKey);
    setMode("api");
  };

  const handleUseDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setApiKey("");
    setMode("demo");
  };

  return (
    <>
      <div className="fixed -z-10">
        <img
          className="h-screen object-cover md:h-auto"
          src={BG_IMG_URL}
          alt="bg-img"
        />
      </div>
      <div className="md:pt-0">
        {mode === "prompt" ? (
          <div className="flex flex-col items-center justify-center min-h-screen px-4">
            <div className="w-full md:w-2/3 bg-black/90 text-white rounded-xl p-8 shadow-lg">
              <h1 className="text-2xl font-semibold mb-4">
                OpenAI API Key Required
              </h1>
              <p className="mb-6 text-gray-300">
                To use the GPT search feature, enter your personal OpenAI API
                key. If you do not want to use a key, choose demo mode and we
                will show a local sample experience.
              </p>
              <input
                className="w-full p-3 mb-4 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-gray-400"
                type="text"
                value={keyInput}
                onChange={(e) => setKeyInput(e.target.value)}
                placeholder="Enter your OpenAI API key"
              />
              <div className="flex flex-col gap-3 md:flex-row">
                <button
                  onClick={handleUseKey}
                  className="w-full md:w-auto bg-red-700 px-5 py-3 rounded-lg text-white"
                >
                  Use my API key
                </button>
                <button
                  onClick={handleUseDemo}
                  className="w-full md:w-auto bg-slate-700 px-5 py-3 rounded-lg text-white"
                >
                  Try demo mode
                </button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="p-4 text-white">
              <div className="mb-2 text-sm flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <span>
                  {mode === "api"
                    ? "Using your OpenAI API key for GPT search."
                    : "Demo mode active: showing a local sample experience."}
                </span>
                <button
                  onClick={() => setMode("prompt")}
                  className="w-full md:w-auto bg-slate-700 px-4 py-2 rounded-lg text-white"
                >
                  Change mode
                </button>
              </div>
              <GptSearchBar onSearch={handleGPTSearchClick} disabled={false} />
            </div>
            <GptMovieSuggestions />
          </>
        )}
      </div>
    </>
  );
};

export default GptSearchPage;
