import { RIGHTS_CARD_CONTENT } from "@/lib/constants/rightsCard";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import type { RefObject } from "preact";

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
  if (!isOpen) return null;

  return (
    <div
      ref={modalRef}
      className="fixed inset-0 z-60 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-label="Your rights card"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Card stage — sized to visual footprint on screen (portrait), unrotated */}
      <div
        className={cn(
          "relative",
          "bg-white text-black border-4 border-black rounded-lg",
          "overflow-hidden",
          "flex items-center justify-center",
        )}
        style={{
          width: "min(calc(100vw - 2rem), 500px)",
          height: "min(calc(100svh - 2rem), 800px)",
        }}
      >
        {/* Close button — unrotated, pinned to top-right of visible card */}
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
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

        {/* Rotated content — swapped dimensions so text flows in landscape */}
        <div
          className={cn(
            "rotate-90",
            "flex flex-col justify-center",
            "px-6 py-4 sm:px-8 sm:py-6",
          )}
          style={{
            width: "min(calc(100svh - 2rem), 800px)",
            height: "min(calc(100vw - 2rem), 500px)",
          }}
        >
          {/* Title */}
          <h2 className="text-lg sm:text-xl font-black uppercase text-center mb-3 sm:mb-4 leading-tight whitespace-nowrap">
            {RIGHTS_CARD_CONTENT.title}
          </h2>

          {/* Bullets */}
          <ul className="space-y-1.5 sm:space-y-2 mb-3 sm:mb-4">
            {RIGHTS_CARD_CONTENT.bullets.map((bullet) => (
              <li
                key={bullet}
                className="text-sm sm:text-base font-medium flex items-start gap-2 leading-snug"
              >
                <span className="shrink-0 mt-0.5" aria-hidden="true">
                  &bull;
                </span>
                <span>{bullet}</span>
              </li>
            ))}
          </ul>

          {/* Footer */}
          <p className="text-xs sm:text-sm text-gray-700 text-center leading-snug mb-5">
            {RIGHTS_CARD_CONTENT.footer}
          </p>

          {/* Disclaimer */}
          <p className="text-[10px] sm:text-xs text-gray-500 italic text-center">
            {RIGHTS_CARD_CONTENT.disclaimer}
          </p>
        </div>
      </div>
    </div>
  );
}
