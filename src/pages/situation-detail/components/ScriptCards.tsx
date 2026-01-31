import { useAccessibility } from "@/context/AccessibilityContext";
import { useLanguage } from "@/context/LanguageContext";
import { useT } from "@/lib/i18n";
import { SCRIPT_REGISTRY } from "@/lib/scripts";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import {
  CheckCircle2 as CheckCircle2Icon,
  Copy as CopyIcon,
  Shield as ShieldIcon,
} from "lucide-react";

interface ScriptCardsProps {
  scripts: readonly string[];
  copiedScript: string | null;
  onCopy: (script: string) => void;
}

export function ScriptCards({
  scripts,
  copiedScript,
  onCopy,
}: ScriptCardsProps) {
  const { largeTextMode } = useAccessibility();
  const t = useT();
  const { lang } = useLanguage();
  const headingClass = getTextSizeClass("heading", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <section className="mb-8" aria-labelledby="scripts-heading">
      <div className="mb-4">
        <h2
          id="scripts-heading"
          className={cn(
            "font-medium text-foreground flex items-center gap-2",
            headingClass,
          )}
        >
          <ShieldIcon
            className="h-5 w-5 text-primary shrink-0"
            aria-hidden="true"
          />
          {t("detail.scriptsHeading")}
        </h2>
      </div>

      {/* Live region for copy feedback */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {copiedScript && t("detail.copiedToClipboard")}
      </div>

      <div className="space-y-1.5">
        {scripts.map((script, idx) => {
          const isCopied = copiedScript === script;
          const meaning =
            lang === "es" ? SCRIPT_REGISTRY[script]?.esMeaning : null;

          return (
            <button
              key={idx}
              type="button"
              onClick={() => onCopy(script)}
              aria-label={`Copy phrase: ${script}`}
              className={cn(
                "w-full text-left min-h-11",
                "p-3 overflow-hidden rounded-md",
                "border shadow-md",
                "transition-colors motion-reduce:transition-none",
                "hover:bg-muted/30 active:bg-muted/50",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
                "bg-card",
              )}
            >
              <div className="flex items-center justify-between gap-3 ">
                <div className="">
                  <p
                    className={cn(
                      "flex-1 min-w-0 text-foreground font-medium leading-relaxed italic",
                      bodyClass,
                    )}
                  >
                    "{script}"
                  </p>
                  {meaning && (
                    <p className="mt-1 text-sm text-muted-foreground">
                      <span className="font-medium">Significa:</span> {meaning}
                    </p>
                  )}
                </div>
                <span
                  className={cn(
                    "p-2 rounded-md shrink-0",
                    "transition-colors motion-reduce:transition-none",
                  )}
                  aria-hidden="true"
                >
                  {isCopied ? (
                    <CheckCircle2Icon className="h-5 w-5 text-primary" />
                  ) : (
                    <CopyIcon className="h-5 w-5 text-muted-foreground" />
                  )}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
