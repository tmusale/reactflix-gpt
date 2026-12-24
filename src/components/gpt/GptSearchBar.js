import React, { useRef } from "react";
import { useSelector } from "react-redux";
import lang from "../../utils/languageConstants";

const GptSearchBar = ({ onSearch, disabled }) => {
  const langKey = useSelector((store) => store.config.lang);
  const searchText = useRef(null);

  return (
    <div className="pt-[55%] md:pt-[15%] flex justify-center">
      <form
        className="w-full md:w-1/2 bg-black grid grid-cols-12 rounded-lg"
        onSubmit={(e) => {
          e.preventDefault();
          if (!disabled) onSearch(searchText);
        }}
      >
        <input
          ref={searchText}
          className="p-4 m-4 col-span-9 rounded-lg bg-slate-900 text-white placeholder-gray-400"
          type="text"
          maxLength={150}
          aria-label="Movie search"
          placeholder={lang[langKey].gptSearchPlaceholder}
          disabled={disabled}
        />
        <button
          type="submit"
          disabled={disabled}
          className={`col-span-3 text-white m-4 px-4 py-2 rounded-lg ${
            disabled ? "bg-gray-600" : "bg-red-700"
          }`}
        >
          {lang[langKey].search}
        </button>
      </form>
    </div>
  );
};

export default GptSearchBar;
