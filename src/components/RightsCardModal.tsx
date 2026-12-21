import { RIGHTS_CARD_CONTENT } from "@/lib/constants/rightsCard";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import type { RefObject } from "preact";
import { useEffect, useState } from "preact/hooks";

function useIsLandscape(): boolean {
  const [isLandscape, setIsLandscape] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(orientation: landscape)").matches;
  });

  useEffect(() => {
    const mql = window.matchMedia("(orientation: landscape)");
    const handler = (e: MediaQueryListEvent) => setIsLandscape(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  return isLandscape;
}

interface RightsCardModalProps {
  isOpen: boolean;
  onClose: () => void;
  modalRef: RefObject<HTMLDivElement>;
  closeBtnRef: RefObject<HTMLButtonElement>;
}

export function RightsCardModal({
  isOpen,
  onClose,
  modalRef,
  closeBtnRef,
}: RightsCardModalProps) {
  const isLandscape = useIsLandscape();
  const t = useT();

  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-60 flex flex-col items-center justify-center pt-[env(safe-area-inset-top,0px)] pl-[env(safe-area-inset-left,0px)] pr-[env(safe-area-inset-right,0px)]"
      role="dialog"
      aria-modal="true"
      aria-label={t("rightsCard.dialogLabel")}
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Localized instruction — unrotated, above the card */}
      <p className="relative z-10 text-2xl font-bold text-white/90 text-center mb-4">
        {t("rightsCard.showInstruction")}
      </p>

      {/* Card stage */}
      <div
        className={cn(
          "relative",
          "bg-white text-black border-4 border-black rounded-lg",
          "overflow-hidden",
          "flex items-center justify-center",
        )}
        style={
          isLandscape
            ? {
                width: "min(calc(100vw - 2rem), 800px)",
                height: "min(calc(100svh - 2rem), 500px)",
              }
            : {
                width: "min(calc(100vw - 2rem), 500px)",
                height: "min(calc(100svh - 2rem), 800px)",
              }
        }
      >
        {/* Close button — unrotated, pinned to top-right of visible card */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={t("rightsCard.close")}
          className={cn(
            "absolute top-2 right-2 z-10",
            "h-9 w-9 rounded-full",
            "bg-gray-100 text-black",
            "flex items-center justify-center",
            "hover:bg-gray-200",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-black focus-visible:ring-offset-2",
            "motion-reduce:transition-none",
          )}
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Content — rotated in portrait, normal in landscape */}
        <div
          className={cn(
            !isLandscape && "rotate-90",
            "flex flex-col justify-center",
            isLandscape
              ? "px-6 py-2 sm:px-8 sm:py-4"
              : "px-6 py-4 sm:px-8 sm:py-6",
          )}
          style={
            isLandscape
              ? { width: "100%", height: "100%" }
              : {
                  width: "min(calc(100svh - 2rem), 800px)",
                  height: "min(calc(100vw - 2rem), 500px)",
                }
          }
        >
          {/* Title */}
          <h2
            className={cn(
              "font-black uppercase text-center leading-tight whitespace-nowrap",
              isLandscape
                ? "text-base sm:text-lg mb-1.5 sm:mb-3"
                : "text-lg sm:text-xl mb-3 sm:mb-4",
            )}
          >
            {RIGHTS_CARD_CONTENT.title}
          </h2>

          {/* Bullets */}
          <ul
            className={cn(
              isLandscape
                ? "space-y-0.5 sm:space-y-1.5 mb-1.5 sm:mb-3"
                : "space-y-1.5 sm:space-y-2 mb-3 sm:mb-4",
            )}
          >
            {RIGHTS_CARD_CONTENT.bullets.map((bullet) => (
              <li
                key={bullet}
                className={cn(
                  "font-medium flex items-start gap-2 leading-snug",
                  isLandscape ? "text-xs sm:text-sm" : "text-sm sm:text-base",
                )}
              >
                <span className="shrink-0 mt-0.5" aria-hidden="true">
                  &bull;
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Footer */}
          <p
            className={cn(
              "text-gray-700 text-center leading-snug",
              isLandscape
                ? "text-[11px] sm:text-xs mb-1.5 sm:mb-3"
                : "text-xs sm:text-sm mb-5",
            )}
          >
            {RIGHTS_CARD_CONTENT.footer}
          </p>

          {/* Disclaimer */}
          <p
            className={cn(
              "text-gray-500 italic text-center",
              isLandscape
                ? "text-[9px] sm:text-[11px]"
                : "text-[10px] sm:text-xs",
            )}
          >
            {RIGHTS_CARD_CONTENT.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
