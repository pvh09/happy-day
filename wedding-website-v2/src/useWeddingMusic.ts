import { useEffect, useRef, useState } from "react";
import { weddingData } from "./weddingData";

const { videoId, start } = weddingData.music;
export const songUrl = `https://www.youtube.com/watch?v=${videoId}&t=${start}s`;

declare global {
  interface Window {
    onYouTubeIframeAPIReady?: () => void;
  }
}

export function useWeddingMusic() {
  const container = useRef<HTMLDivElement>(null);
  const player = useRef<YT.Player | null>(null);
  const pending = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const host = container.current;
    if (!host) return;
    let instance: YT.Player | undefined;
    let disposed = false;
    const fail = () => {
      if (disposed) return;
      pending.current = false;
      setPlaying(false);
      setUnavailable(true);
    };
    const timeout = window.setTimeout(fail, 15000);

    function init() {
      if (disposed || !host || instance) return;
      // YouTube replaces this child with its iframe. React owns the parent.
      const target = document.createElement("div");
      host.replaceChildren(target);
      instance = new YT.Player(target, {
        videoId,
        width: "100%",
        height: "100%",
        playerVars: { start, playsinline: 1, origin: location.origin, rel: 0 },
        events: {
          onReady({ target }) {
            if (disposed) return;
            clearTimeout(timeout);
            player.current = target;
            setUnavailable(false);
            if (pending.current) target.playVideo();
            pending.current = false;
          },
          onStateChange({ data }) {
            if (disposed) return;
            if (data === YT.PlayerState.PLAYING) {
              setBlocked(false);
              setPlaying(true);
            } else if (data === YT.PlayerState.PAUSED || data === YT.PlayerState.ENDED) {
              setPlaying(false);
            }
          },
          onAutoplayBlocked() {
            if (disposed) return;
            setPlaying(false);
            setBlocked(true);
          },
          onError: fail,
        },
      });
    }

    const script = document.createElement("script");
    if (typeof YT !== "undefined" && YT.Player) init();
    else {
      window.onYouTubeIframeAPIReady = init;
      script.src = "https://www.youtube.com/iframe_api";
      script.onerror = fail;
      document.head.append(script);
    }
    return () => {
      disposed = true;
      clearTimeout(timeout);
      if (window.onYouTubeIframeAPIReady === init)
        delete window.onYouTubeIframeAPIReady;
      script.remove();
      instance?.destroy();
      player.current = null;
    };
  }, []);

  function play() {
    const current = player.current;
    if (unavailable) return;
    if (!current) {
      // An early tap on the invitation can precede the iframe's ready event.
      pending.current = true;
      return;
    }
    if (current.getPlayerState() === YT.PlayerState.ENDED)
      current.seekTo(start, true);
    current.playVideo();
  }

  function toggle() {
    if (playing) player.current?.pauseVideo();
    else play();
  }

  return { container, playing, unavailable, blocked, play, toggle };
}
