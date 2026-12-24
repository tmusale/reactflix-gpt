import { addUpcomingMovies } from "../utils/moviesSlice";
import useMovieList from "./useMovieList";

const useUpcomingMovies = () =>
  useMovieList("upcomingMovies", "movie/upcoming", addUpcomingMovies);

export default useUpcomingMovies;
