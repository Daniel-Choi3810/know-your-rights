import { Shield, Copy, CheckCircle2 } from "lucide-react";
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
    <section className="mb-8">
      <div className="mb-2">
        <h2
          className={cn(
            "font-medium text-foreground flex items-center gap-2",
            headingClass,
          )}
        >
          <Shield className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
          Exact words to say
        </h2>
        <p className="text-xs text-muted-foreground ml-7 mt-0.5">
          Tap to copy
        </p>
      </div>

      <div className="space-y-1.5">
        {scripts.map((script, idx) => {
          const isCopied = copiedScript === script;

          return (
            <button
              key={idx}
              type="button"
              onClick={() => onCopy(script)}
              aria-label={`Copy: ${script}`}
              className={cn(
                "w-full text-left",
                "p-3 overflow-hidden rounded-md",
                "border-0 shadow-md",
                "transition-colors motion-reduce:transition-none",
                "hover:bg-muted/30 active:bg-muted/50",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
                "bg-card"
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
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  ) : (
                    <Copy className="h-5 w-5 text-muted-foreground" />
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
