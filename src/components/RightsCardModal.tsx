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
      className="fixed inset-0 z-60 flex flex-col bg-white px-3 pt-[max(0.5rem,env(safe-area-inset-top,0px))] pb-[max(0.5rem,env(safe-area-inset-bottom,0px))]"
      role="dialog"
      aria-modal="true"
      aria-label={t("rightsCard.dialogLabel")}
    >
      <div className="relative z-10 flex items-center gap-3 py-1">
        <p
          className="min-w-0 flex-1 text-lg font-bold leading-snug"
          style={{ color: "#1E293B" }}
        >
          {t("rightsCard.showInstruction")}
        </p>
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={t("rightsCard.close")}
          className={cn(
            "shrink-0 min-h-11 min-w-11 h-11 px-4",
            "rounded-md border font-bold text-base",
            "flex items-center justify-center",
            "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1E293B] focus-visible:ring-offset-2",
            "motion-reduce:transition-none",
          )}
          style={{
            background: "#F1F5F9",
            color: "#1E293B",
            borderColor: "#CBD5E1",
          }}
        >
          {t("rightsCard.close")}
        </button>
      </div>

      <div
        className={cn(
          "rights-card-stage relative z-10 flex-1 min-h-0 w-full",
          isLandscape ? "rights-card-stage-landscape" : "rights-card-stage-portrait",
        )}
      >
        <div
          className={cn(
            "rights-card-frame",
            isLandscape ? "rights-card-frame-landscape" : "rights-card-frame-portrait",
          )}
          style={{ border: "2px solid #CBD5E1", background: "#ffffff" }}
        >
          <div className={cn("rights-card-fit", !isLandscape && "rights-card-fit-rotated")}>
            <RightsCardSurface variant="modal" />
          </div>
        </div>
      </div>
    </div>
  );
}
