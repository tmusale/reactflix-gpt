import React from "react";
import { useSelector } from "react-redux";
import VideoTitle from "./VideoTitle";
import VideoBackground from "./VideoBackground";

const MainContainer = () => {
  const movies = useSelector((store) => store.movies?.nowPlayingMovies);
  const sizeClass = "h-[75vw] max-h-[85vh] md:h-[56.25vw]";

  // Hold the space while loading so the rows don't jump.
  if (!movies) return <div className={`${sizeClass} animate-pulse bg-white/5`} />;
  if (!movies.length) return <div className="h-20" />;

  const { id, title, overview } = movies[0];
  return (
    <div className={`relative overflow-hidden bg-black ${sizeClass}`}>
      <VideoBackground movieId={id} />
      <VideoTitle movieId={id} title={title} overview={overview} />
    </div>
  );
};

export default MainContainer;
