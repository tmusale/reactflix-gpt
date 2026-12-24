import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchTmdb } from "../utils/api";
import { addTrailerVideo } from "../utils/moviesSlice";

const useMovieTrailer = (movieId) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!movieId) return;
    fetchTmdb(`movie/${movieId}/videos`)
      .then(({ results = [] }) => {
        const trailer = results.find((video) => video.type === "Trailer");
        dispatch(addTrailerVideo(trailer || results[0] || null));
      })
      .catch(() => dispatch(addTrailerVideo(null)));
  }, [dispatch, movieId]);
};

export default useMovieTrailer;
