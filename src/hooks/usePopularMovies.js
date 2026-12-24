import { addPopularMovies } from "../utils/moviesSlice";
import useMovieList from "./useMovieList";

const usePopularMovies = () =>
  useMovieList("popularMovies", "movie/popular", addPopularMovies);

export default usePopularMovies;
