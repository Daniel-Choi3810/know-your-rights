import { useEffect, useRef, useState } from "preact/hooks";

export interface UseScriptAudioReturn {
  /** The unique ID of the card currently playing, or null */
  speakingId: string | null;
  /** Play audio for a script card (stops any current playback first) */
  play: (id: string, audioSrc: string) => void;
  /** Stop current playback */
  stop: () => void;
}

export function useScriptAudio(): UseScriptAudioReturn {
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const activeIdRef = useRef<string | null>(null);

  // Create a single shared Audio instance on mount
  useEffect(() => {
    audioRef.current = new Audio();
    return () => {
      stopInternal();
    };
  }, []);

  // Stop audio on page refresh/close
  useEffect(() => {
    const handleBeforeUnload = () => stopInternal();
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, []);

  function stopInternal() {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
      audio.removeAttribute("src");
    }
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }
    activeIdRef.current = null;
    setSpeakingId(null);
  }

  const stop = () => {
    stopInternal();
  };

  const play = (id: string, audioSrc: string) => {
    const audio = audioRef.current;
    if (!audio) return;

    // Toggle off if tapping the same card
    if (activeIdRef.current === id) {
      stopInternal();
      return;
    }

    // Stop any current playback
    audio.pause();
    audio.currentTime = 0;
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
      objectUrlRef.current = null;
    }

    const playId = id;
    activeIdRef.current = playId;
    setSpeakingId(playId);

    // Fetch → blob → object URL to avoid Range request issues with SW
    fetch(audioSrc)
      .then((res) => {
        if (!res.ok) throw new Error(`Audio fetch failed: ${res.status}`);
        return res.blob();
      })
      .then((blob) => {
        // Guard: user may have tapped stop/another card while fetching
        if (activeIdRef.current !== playId) return;

        const url = URL.createObjectURL(blob);
        objectUrlRef.current = url;
        audio.src = url;

        audio.onended = () => {
          if (activeIdRef.current === playId) {
            stopInternal();
          }
        };
        audio.onerror = () => {
          if (activeIdRef.current === playId) {
            stopInternal();
          }
        };

        return audio.play();
      })
      .catch(() => {
        // Fetch failed or play() rejected — reset silently
        if (activeIdRef.current === playId) {
          stopInternal();
        }
      });
  };

  return { speakingId, play, stop };
}
