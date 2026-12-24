import { onAuthStateChanged, signOut } from "firebase/auth";
import React, { useEffect } from "react";
import { auth } from "../utils/firebase";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { SUPPORTED_LANGUAGES } from "../utils/constants";
import Logo from "./Logo";
import { toggleGptSearchView } from "../utils/gptSlice";
import { changeLanguage } from "../utils/configSlice";

const Header = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const language = useSelector((store) => store.config.lang);
  const dispatch = useDispatch();
  const user = useSelector((store) => store.user);
  const showGptSearch = useSelector((store) => store.gpt.showGptSearch);
  const handleSignOut = () => {
    signOut(auth)
      .then(() => {})
      .catch((error) => {
        navigate("/error");
      });
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        const { uid, email, displayName, photoURL } = user;
        dispatch(
          addUser({
            uid: uid,
            email: email,
            displayName: displayName,
            photoURL: photoURL,
          })
        );
        // Only leave the login page. Other pages, like a movie, stay open.
        if (window.location.pathname === "/") navigate("/browse");
      } else {
        dispatch(removeUser());
        navigate("/");
      }
    });

    // Unsuscribe when component unmount
    return () => unsubscribe();
  }, [dispatch, navigate]);

  const isBrowsePage = pathname === "/browse";
  const isSearchOpen = isBrowsePage && showGptSearch;

  const handleGptSearchClick = () => {
    // From a movie page, always open the search view.
    if (isBrowsePage || !showGptSearch) dispatch(toggleGptSearchView());
    if (!isBrowsePage) navigate("/browse");
  };

  // The logo always leads to the home view, not the search view.
  const handleLogoClick = () => {
    if (showGptSearch) dispatch(toggleGptSearchView());
    window.scrollTo(0, 0);
  };

  const handleLanguageChange = (e) => {
    dispatch(changeLanguage(e.target.value));
  };

  const initial = (user?.displayName || user?.email || "?").charAt(0).toUpperCase();

  return (
    <header className="absolute inset-x-0 top-0 z-30 bg-gradient-to-b from-black/90 to-transparent">
      <div className="page-x flex h-20 items-center justify-between gap-3">
        <Link to="/browse" aria-label="Reactflix home" onClick={handleLogoClick}>
          <Logo />
        </Link>
        {user && (
          <nav className="flex items-center gap-1.5 sm:gap-2 md:gap-3">
            {isSearchOpen && (
              <select
                aria-label="Language"
                className="btn-glass cursor-pointer px-1 sm:px-2 [&>option]:text-black"
                value={language}
                onChange={handleLanguageChange}
              >
                {SUPPORTED_LANGUAGES.map((lang) => (
                  <option key={lang.identifier} value={lang.identifier}>
                    {lang.name}
                  </option>
                ))}
              </select>
            )}
            <button className="btn-glass" onClick={handleGptSearchClick}>
              {isSearchOpen ? "Home" : "\u2726 AI Search"}
            </button>
            <button className="btn-glass" onClick={handleSignOut}>
              Sign Out
            </button>
            <span
              title={user.displayName || user.email}
              className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-red-500 to-red-800 text-sm font-bold"
            >
              {initial}
            </span>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
