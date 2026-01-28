import {
  Shield as ShieldIcon,
  Copy as CopyIcon,
  CheckCircle2 as CheckCircle2Icon,
  ArrowDown,
} from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

interface ScriptCardsProps {
  scripts: string[];
  copiedScript: string | null;
  onCopy: (script: string) => void;
}

export function ScriptCards({
  scripts,
  copiedScript,
  onCopy,
}: ScriptCardsProps) {
  const { largeTextMode } = useAccessibility();
  const headingClass = getTextSizeClass("heading", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <section className="mb-8" aria-labelledby="scripts-heading">
      <div className="mb-2">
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
          Exact words to say
        </h2>
        <div className="flex items-center gap-x-1 text-xs text-muted-foreground ml-7 mt-0.5">
          <p className="">Tap the words below to copy</p>
          <ArrowDown width="15px" />
        </div>
      </div>

      {/* Live region for copy feedback */}
      <div aria-live="polite" aria-atomic="true" className="sr-only">
        {copiedScript && "Copied to clipboard"}
      </div>

      <div className="space-y-1.5">
        {scripts.map((script, idx) => {
          const isCopied = copiedScript === script;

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
              <div className="flex items-center gap-3">
                <p
                  className={cn(
                    "flex-1 min-w-0 text-foreground font-medium leading-relaxed italic",
                    bodyClass,
                  )}
                >
                  "{script}"
                </p>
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
