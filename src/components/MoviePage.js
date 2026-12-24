import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "./Header";
import { fetchTmdb } from "../utils/api";
import { IMG_CDN_URL } from "../utils/constants";

const pickTrailer = (videos = []) => {
  const onYouTube = videos.filter((video) => video.site === "YouTube");
  return onYouTube.find((video) => video.type === "Trailer") || onYouTube[0];
};

const MoviePage = () => {
  const { movieId } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState({});

  useEffect(() => {
    let ignore = false;
    window.scrollTo(0, 0);
    fetchTmdb(`movie/${movieId}`)
      .then((movie) => !ignore && setResult({ id: movieId, movie }))
      .catch((error) => !ignore && setResult({ id: movieId, error: error.message }));
    return () => {
      ignore = true;
    };
  }, [movieId]);

  // Ignore a result that belongs to a previously opened movie.
  const { movie, error } = result.id === movieId ? result : {};
  const trailer = pickTrailer(movie?.videos?.results);

  // A directly opened link has no earlier page in the app to go back to.
  const goBack = () =>
    window.history.state?.idx > 0 ? navigate(-1) : navigate("/browse");

  const details = [
    movie?.release_date?.slice(0, 4),
    movie?.runtime ? `${Math.floor(movie.runtime / 60)}h ${movie.runtime % 60}m` : null,
    movie?.vote_count ? `\u2605 ${movie.vote_average.toFixed(1)}` : null,
  ].filter(Boolean);

  return (
    <div className="min-h-screen bg-ink">
      <Header />
      <main className="page-x pb-12 pt-24">
        <button onClick={goBack} className="btn-glass mb-4">
          &larr; Back
        </button>

        {error && <p role="alert">{error}</p>}
        {!movie && !error && (
          <div role="status" aria-label="Loading" className="aspect-video max-h-[70vh] w-full animate-pulse rounded-xl bg-white/5" />
        )}

        {movie && (
          <>
            <div className="aspect-video max-h-[70vh] w-full overflow-hidden rounded-xl bg-black ring-1 ring-white/10">
              {trailer ? (
                <iframe
                  className="h-full w-full"
                  src={`https://www.youtube.com/embed/${trailer.key}?autoplay=1&mute=1`}
                  title={`${movie.title} trailer`}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <p className="flex h-full items-center justify-center text-gray-400">
                  No trailer available.
                </p>
              )}
            </div>

            <div className="mt-8 flex gap-8">
              {movie.poster_path && (
                <img
                  className="hidden aspect-[2/3] w-44 shrink-0 self-start rounded-lg object-cover ring-1 ring-white/10 md:block"
                  src={IMG_CDN_URL + movie.poster_path}
                  alt=""
                />
              )}
              <div>
                <h1 className="text-2xl md:text-4xl font-extrabold tracking-tight">
                  {movie.title}
                </h1>
                <p className="mt-2 text-sm font-medium text-gray-400">
                  {details.join("  \u00b7  ")}
                </p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {movie.genres?.map((genre) => (
                    <li key={genre.id} className="rounded-full border border-white/15 px-3 py-1 text-xs text-gray-300">
                      {genre.name}
                    </li>
                  ))}
                </ul>
                <p className="mt-4 max-w-3xl leading-relaxed text-gray-200">
                  {movie.overview}
                </p>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
};

export default MoviePage;
