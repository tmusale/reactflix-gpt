import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchTmdb } from "../utils/api";
import { setMoviesError } from "../utils/moviesSlice";

// Loads one TMDB list into the store, once.
const useMovieList = (stateKey, path, addAction) => {
  const dispatch = useDispatch();
  const movies = useSelector((store) => store.movies[stateKey]);

  useEffect(() => {
    if (movies) return;
    fetchTmdb(path)
      .then((data) => dispatch(addAction(data.results)))
      .catch(() => dispatch(setMoviesError()));
  }, [movies, path, addAction, dispatch]);
};

export default useMovieList;
