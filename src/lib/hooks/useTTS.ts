import { useEffect, useRef, useState } from "preact/hooks";

export interface UseTTSReturn {
  /** The unique ID of the card currently being spoken, or null */
  speakingId: string | null;
  /** Start speaking a script (stops any current speech first) */
  speak: (id: string, text: string) => void;
  /** Stop current speech */
  stop: () => void;
  /** Whether the browser supports speechSynthesis */
  isSupported: boolean;
}

export function useTTS(): UseTTSReturn {
  const isSupported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Find the best English voice
  useEffect(() => {
    if (!isSupported) return;

    const pickVoice = () => {
      const voices = speechSynthesis.getVoices();

      const preferred = voices.filter(
        (v) =>
          v.lang.startsWith("en") &&
          !/novelty|whisper|child|fred/i.test(v.name),
      );

      const enUS =
        preferred.find((v) => v.lang === "en-US") ??
        preferred.find((v) => v.lang === "en");

      voiceRef.current = enUS ?? null;
    };

    pickVoice();
    speechSynthesis.addEventListener("voiceschanged", pickVoice);
    return () => {
      speechSynthesis.removeEventListener("voiceschanged", pickVoice);
    };
  }, [isSupported]);

  // Stop speech on page refresh/close and on unmount
  useEffect(() => {
    if (!isSupported) return;

    const handleBeforeUnload = () => speechSynthesis.cancel();

    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      speechSynthesis.cancel();
    };
  }, [isSupported]);

  const speak = (id: string, text: string) => {
    if (!isSupported) return;

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    if (voiceRef.current) {
      utterance.voice = voiceRef.current;
    }
    utterance.rate = 0.9;

    utterance.onend = () => {
      if (utteranceRef.current === utterance) setSpeakingId(null);
    };
    utterance.onerror = () => {
      if (utteranceRef.current === utterance) setSpeakingId(null);
    };

    utteranceRef.current = utterance;
    speechSynthesis.speak(utterance);
    setSpeakingId(id);
  };

  const stop = () => {
    if (!isSupported) return;
    utteranceRef.current = null;
    speechSynthesis.cancel();
    setSpeakingId(null);
  };

  return { speakingId, speak, stop, isSupported };
}
