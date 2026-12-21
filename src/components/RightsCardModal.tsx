import { RightsCardSurface } from "@/components/RightsCardSurface";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";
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
      className="fixed inset-0 z-60 flex flex-col items-center justify-center px-4 pt-[env(safe-area-inset-top,0px)] pb-[env(safe-area-inset-bottom,0px)]"
      role="dialog"
      aria-modal="true"
      aria-label={t("rightsCard.dialogLabel")}
    >
      <div
        className="absolute inset-0 bg-black/70"
        onClick={onClose}
        aria-hidden="true"
      />

      <p className="relative z-10 text-2xl font-bold text-white text-center mb-4 px-2">
        {t("rightsCard.showInstruction")}
      </p>

      <div
        className="rights-card-stage relative z-10 bg-white text-black border-4 border-black overflow-hidden"
        style={
          isLandscape
            ? {
                width: "min(calc(100vw - 2rem), calc((100svh - 9rem) * 3.5 / 2.25))",
                aspectRatio: "3.5 / 2.25",
              }
            : {
                width: "min(calc(100vw - 2rem), calc((100svh - 12rem) * 2.25 / 3.5))",
                aspectRatio: "2.25 / 3.5",
              }
        }
      >
        <div className={cn("rights-card-fit", !isLandscape && "rights-card-fit-rotated")}>
          <RightsCardSurface />
        </div>
      </div>

      <button
        ref={closeBtnRef}
        type="button"
        onClick={onClose}
        aria-label={t("rightsCard.close")}
        className={cn(
          "relative z-10 mt-4",
          "min-h-11 min-w-11 h-12 px-8",
          "rounded-md border-2 border-black",
          "bg-white text-black font-bold text-lg",
          "flex items-center justify-center",
          "hover:bg-gray-100",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black",
          "motion-reduce:transition-none",
        )}
      >
        {t("rightsCard.close")}
      </button>
    </div>
  );
}
