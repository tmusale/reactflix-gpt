import { addTopRatedMovies } from "../utils/moviesSlice";
import useMovieList from "./useMovieList";

const useTopRatedMovies = () =>
  useMovieList("topRatedMovies", "movie/top_rated", addTopRatedMovies);

export default useTopRatedMovies;
