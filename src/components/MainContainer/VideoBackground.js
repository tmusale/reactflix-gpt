import {
  faPause,
  faPlay,
  faVolumeHigh,
  faVolumeXmark,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useRef, useState } from "react";
import { useSelector } from "react-redux";
import useMovieTrailer from "../../hooks/useMovieTrailer";

function VideoBackground({ movieId }) {
  useMovieTrailer(movieId);
  const trailerVideo = useSelector((store) => store.movies?.trailerVideo);
  const player = useRef(null);
  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);

  if (!trailerVideo?.key) return null;
  const { key } = trailerVideo;

  // YouTube's embedded player accepts commands as messages (enablejsapi=1).
  const sendCommand = (func) => {
    player.current?.contentWindow?.postMessage(
      JSON.stringify({ event: "command", func, args: [] }),
      "https://www.youtube.com"
    );
  };

  const togglePlay = () => {
    sendCommand(isPlaying ? "pauseVideo" : "playVideo");
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    sendCommand(isMuted ? "unMute" : "mute");
    setIsMuted(!isMuted);
  };

  return (
    <>
      <iframe
        ref={player}
        onLoad={() => setIsReady(true)}
        className="pointer-events-none absolute left-0 top-1/2 aspect-video w-full -translate-y-1/2 scale-[1.35]"
        src={`https://www.youtube.com/embed/${key}?autoplay=1&mute=1&controls=0&loop=1&playlist=${key}&playsinline=1&enablejsapi=1`}
        title="Featured trailer"
        tabIndex={-1}
        allow="autoplay; encrypted-media"
        referrerPolicy="strict-origin-when-cross-origin"
      />
      {isReady && (
        <div className="pointer-events-none absolute inset-x-0 top-20 z-10 md:bottom-20 md:top-auto">
          <div className="page-x flex justify-end gap-2">
            <button
              type="button"
              className="btn-glass pointer-events-auto w-10 rounded-full !px-0"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause trailer" : "Play trailer"}
            >
              <FontAwesomeIcon icon={isPlaying ? faPause : faPlay} />
            </button>
            <button
              type="button"
              className="btn-glass pointer-events-auto w-10 rounded-full !px-0"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute trailer" : "Mute trailer"}
            >
              <FontAwesomeIcon icon={isMuted ? faVolumeXmark : faVolumeHigh} />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default VideoBackground;
