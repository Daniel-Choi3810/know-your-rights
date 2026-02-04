import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";
import { SCRIPT_REGISTRY } from "@/lib/scripts";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import {
  CheckCircle2 as CheckCircle2Icon,
  Copy as CopyIcon,
} from "lucide-react";
import { useState } from "preact/hooks";

interface InlineScriptProps {
  script: string;
  copiedScript: string | null;
  onCopy: (script: string) => void;
  /** Controlled open state — if provided with onToggle, component is controlled. */
  isOpen?: boolean;
  /** Controlled toggle callback. */
  onToggle?: () => void;
}

/**
 * Collapsible inline script reveal that sits under a checklist step.
 * Supports controlled mode (isOpen + onToggle) for single-open-per-group,
 * or uncontrolled mode (internal state) when used standalone.
 */
export function InlineScript({
  script,
  copiedScript,
  onCopy,
  isOpen: controlledIsOpen,
  onToggle,
}: InlineScriptProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isControlled = onToggle !== undefined;
  const isOpen = isControlled ? !!controlledIsOpen : internalOpen;
  const t = useT();
  const { lang } = useLanguage();
  const bodyClass = getTextSizeClass("body");
  const captionClass = getTextSizeClass("caption");

  const isCopied = copiedScript === script;
  const meaning =
    lang === "es"
      ? (SCRIPT_REGISTRY as Record<string, { esMeaning?: string } | undefined>)[
          script
        ]?.esMeaning
      : null;

  return (
    <div>
      {/* Live region for copy feedback */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {copiedScript && t("detail.copiedToClipboard")}
      </div>

      {/* add conditonal rendering isOpen &&  if we want to bring back hidden text functionality*/}
      {
        <div className="mb-2">
          <p className="mb-2 text-muted-foreground font-medium tracking-wide">
            {t("detail.say")}
          </p>
          <button
            type="button"
            onClick={() => onCopy(script)}
            aria-label={`Copy phrase: ${script}`}
            className={cn(
              "w-full text-left min-h-11",
              "p-3 overflow-hidden rounded-md",
              "border border-border/50 bg-muted/30",
              "transition-colors motion-reduce:transition-none",
              "hover:bg-muted/50 active:bg-muted/70",
              "focus-visible:outline-none focus-visible:ring-2",
              "focus-visible:ring-primary focus-visible:ring-offset-2",
            )}
          >
            <div className="flex items-center justify-between gap-3">
              <div>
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
              <span className="p-2 rounded-md shrink-0" aria-hidden="true">
                {isCopied ? (
                  <CheckCircle2Icon className="h-5 w-5 text-primary" />
                ) : (
                  <CopyIcon className="h-5 w-5 text-muted-foreground" />
                )}
              </span>
            </div>
          </button>
        </div>
      }

      {/* add button here if we want to bring back hidden text functionality*/}

      {/* <button
        type="button"
        onClick={() =>
          isControlled ? onToggle!() : setInternalOpen(!internalOpen)
        }
        aria-expanded={isOpen}
        className={cn(
          "flex items-center gap-1 min-h-11 px-1",
          "text-primary font-medium",
          "transition-colors motion-reduce:transition-none",
          "hover:text-primary/80",
          "focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-primary focus-visible:ring-offset-2",
          "rounded-md touch-manipulation",
          captionClass,
        )}
      >
        <span>{isOpen ? t("detail.hideScript") : t("detail.showScript")}</span>
        <ChevronRight
          className={cn(
            "h-4 w-4 transition-transform duration-200 motion-reduce:transition-none",
            isOpen && "rotate-90",
          )}
          aria-hidden="true"
        />
      </button> */}
    </div>
  );
}
