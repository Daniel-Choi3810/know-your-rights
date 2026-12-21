import { useLanguage } from "@/context/LanguageContext";
import { trackEvent } from "@/lib/analytics";
import { useT } from "@/lib/i18n";
import {
  getScriptAudioSrc,
  getScriptMeaning,
  type CanonicalSituationId,
} from "@/lib/scripts";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import {
  CheckCircle2 as CheckCircle2Icon,
  Copy as CopyIcon,
  Volume2 as Volume2Icon,
  VolumeX as VolumeXIcon,
} from "lucide-react";

interface InlineScriptProps {
  script: string;
  /** Canonical situation id for privacy-safe analytics. */
  situationId: CanonicalSituationId;
  /** Unique identifier for this script card instance. */
  scriptId: string;
  copiedScript: string | null;
  onCopy: (script: string) => void;
  /** Controlled open state — if provided with onToggle, component is controlled. */
  isOpen?: boolean;
  /** Controlled toggle callback. */
  onToggle?: () => void;
  /** The unique ID of the card currently playing, or null. */
  speakingId: string | null;
  /** Start playing audio by card ID. */
  onSpeak: (id: string, audioSrc: string) => void;
  /** Stop current playback. */
  onStopSpeaking: () => void;
}

/**
 * Inline script card with speaker and copy icon buttons.
 */
export function InlineScript({
  script,
  situationId,
  scriptId,
  copiedScript,
  onCopy,
  speakingId,
  onSpeak,
  onStopSpeaking,
}: InlineScriptProps) {
  const t = useT();
  const { lang } = useLanguage();
  const bodyClass = getTextSizeClass("body");

  const isCopied = copiedScript === script;
  const isSpeaking = speakingId === scriptId;
  const meaning = getScriptMeaning(script, lang);
  const audioSrc = getScriptAudioSrc(script);

  const handleSpeakerClick = () => {
    if (isSpeaking) {
      onStopSpeaking();
    } else if (audioSrc) {
      onSpeak(scriptId, audioSrc);
      trackEvent("script_audio_played", { lang, id: situationId });
    }
  };

  return (
    <div>
      {/* Live region for copy feedback */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {copiedScript && t("detail.copiedToClipboard")}
      </div>

      <div className="mb-2">
        <p className="mb-2 text-muted-foreground font-medium tracking-wide">
          {t("detail.say")}
        </p>
        <div
          className={cn(
            "w-full min-h-11",
            "p-3 overflow-hidden rounded-md",
            "border border-border/80 bg-muted/30",
          )}
        >
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p
                className={cn(
                  "text-foreground font-medium leading-relaxed italic",
                  bodyClass,
                )}
              >
                &ldquo;{script}&rdquo;
              </p>
              {meaning && (
                <p className="mt-1 text-sm text-muted-foreground">
                  <span className="italic">{meaning}</span>
                </p>
              )}
            </div>
            <div className="flex gap-2 shrink-0">
              {audioSrc && (
                <button
                  type="button"
                  onClick={handleSpeakerClick}
                  aria-label={
                    isSpeaking
                      ? t("detail.stopReading")
                      : `${t("detail.readAloud")}: ${script}`
                  }
                  className={cn(
                    "p-2 rounded-md min-h-11 min-w-11",
                    "flex items-center justify-center",
                    "transition-colors motion-reduce:transition-none",
                    "hover:bg-muted/50 active:bg-muted/70",
                    "focus-visible:outline-none focus-visible:ring-2",
                    "focus-visible:ring-primary focus-visible:ring-offset-2",
                  )}
                >
                  {isSpeaking ? (
                    <VolumeXIcon
                      className="h-5 w-5 text-primary animate-pulse motion-reduce:animate-none"
                      aria-hidden="true"
                    />
                  ) : (
                    <Volume2Icon
                      className="h-5 w-5 text-muted-foreground"
                      aria-hidden="true"
                    />
                  )}
                </button>
              )}
              <button
                type="button"
                onClick={() => onCopy(script)}
                aria-label={`${t("detail.copyPhrase")}: ${script}`}
                className={cn(
                  "p-2 rounded-md min-h-11 min-w-11",
                  "flex items-center justify-center",
                  "transition-colors motion-reduce:transition-none",
                  "hover:bg-muted/50 active:bg-muted/70",
                  "focus-visible:outline-none focus-visible:ring-2",
                  "focus-visible:ring-primary focus-visible:ring-offset-2",
                )}
              >
                {isCopied ? (
                  <CheckCircle2Icon
                    className="h-5 w-5 text-primary"
                    aria-hidden="true"
                  />
                ) : (
                  <CopyIcon
                    className="h-5 w-5 text-muted-foreground"
                    aria-hidden="true"
                  />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
