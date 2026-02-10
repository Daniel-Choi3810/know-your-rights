import { useEffect, useRef, useState } from "preact/hooks";

export interface UseTTSReturn {
  /** The script string currently being spoken, or null */
  speakingScript: string | null;
  /** Start speaking a script (stops any current speech first) */
  speak: (text: string) => void;
  /** Stop current speech */
  stop: () => void;
  /** Whether the browser supports speechSynthesis */
  isSupported: boolean;
}

export function useTTS(): UseTTSReturn {
  const isSupported =
    typeof window !== "undefined" && "speechSynthesis" in window;

  const [speakingScript, setSpeakingScript] = useState<string | null>(null);
  const voiceRef = useRef<SpeechSynthesisVoice | null>(null);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Find the best English voice
  useEffect(() => {
    if (!isSupported) return;

    const pickVoice = () => {
      const voices = speechSynthesis.getVoices();
      const exact = voices.find((v) => v.lang === "en-US");
      const fallback = voices.find((v) => v.lang.startsWith("en"));
      voiceRef.current = exact ?? fallback ?? null;
    };

    pickVoice();
    speechSynthesis.addEventListener("voiceschanged", pickVoice);
    return () => {
      speechSynthesis.removeEventListener("voiceschanged", pickVoice);
    };
  }, [isSupported]);

  // Cleanup on unmount
  useEffect(() => {
    if (!isSupported) return;
    return () => {
      speechSynthesis.cancel();
    };
  }, [isSupported]);

  const speak = (text: string) => {
    if (!isSupported) return;

    speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    if (voiceRef.current) {
      utterance.voice = voiceRef.current;
    }
    utterance.rate = 0.9;

    utterance.onend = () => {
      if (utteranceRef.current === utterance) setSpeakingScript(null);
    };
    utterance.onerror = () => {
      if (utteranceRef.current === utterance) setSpeakingScript(null);
    };

    utteranceRef.current = utterance;
    speechSynthesis.speak(utterance);
    setSpeakingScript(text);
  };

  const stop = () => {
    if (!isSupported) return;
    utteranceRef.current = null;
    speechSynthesis.cancel();
    setSpeakingScript(null);
  };

  return { speakingScript, speak, stop, isSupported };
}
