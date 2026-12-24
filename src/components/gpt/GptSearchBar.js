import React, { useRef } from "react";
import { useSelector } from "react-redux";
import lang from "../../utils/languageConstants";

const GptSearchBar = ({ onSearch, disabled }) => {
  const langKey = useSelector((store) => store.config.lang);
  const searchText = useRef(null);

  return (
    <form
      className="mx-auto flex w-full max-w-2xl gap-2 rounded-xl border border-white/10 bg-black/60 p-2 shadow-2xl backdrop-blur"
      onSubmit={(e) => {
        e.preventDefault();
        if (!disabled) onSearch(searchText);
      }}
    >
      <input
        ref={searchText}
        className="h-12 min-w-0 flex-1 bg-transparent px-3 text-sm sm:text-base text-white placeholder-gray-400 focus:outline-none"
        type="text"
        maxLength={150}
        aria-label="Movie search"
        placeholder={lang[langKey].gptSearchPlaceholder}
        disabled={disabled}
      />
      <button type="submit" disabled={disabled} className="btn-primary h-12 px-6">
        {lang[langKey].search}
      </button>
    </form>
  );
};

export default GptSearchBar;
