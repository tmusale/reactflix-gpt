import { addNowPlayingMovies } from "../utils/moviesSlice";
import useMovieList from "./useMovieList";

const useNowPlayingMovies = () =>
  useMovieList("nowPlayingMovies", "movie/now_playing", addNowPlayingMovies);

export default useNowPlayingMovies;
