import { Shield, Copy, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

interface ScriptCardsProps {
  scripts: string[];
  copiedScript: string | null;
  onCopy: (script: string) => void;
}

export function ScriptCards({ scripts, copiedScript, onCopy }: ScriptCardsProps) {
  const { largeTextMode } = useAccessibility();
  const headingClass = getTextSizeClass("heading", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <section className="mb-10">
      <h2
        className={cn(
          "font-semibold text-foreground mb-4 flex items-center gap-2",
          headingClass
        )}
      >
        <Shield className="h-5 w-5 text-primary shrink-0" aria-hidden="true" />
        Exact words to say
      </h2>

      <div className="space-y-3">
        {scripts.map((script, idx) => {
          const isCopied = copiedScript === script;

          return (
            <Card
              key={idx}
              className={cn(
                "p-4 overflow-hidden",
                "border border-border/50 bg-muted/10",
                "transition-colors motion-reduce:transition-none",
                "hover:bg-muted/20"
              )}
            >
              <div className="flex items-center gap-3">
                <p
                  className={cn(
                    "flex-1 min-w-0 text-foreground font-medium leading-relaxed italic",
                    bodyClass
                  )}
                >
                  "{script}"
                </p>
                <button
                  type="button"
                  onClick={() => onCopy(script)}
                  aria-label={`Copy: ${script}`}
                  className={cn(
                    "p-2 rounded-md shrink-0",
                    "transition-colors motion-reduce:transition-none",
                    "hover:bg-muted active:bg-muted/70",
                    "focus-visible:outline-none focus-visible:ring-2",
                    "focus-visible:ring-primary focus-visible:ring-offset-2"
                  )}
                >
                  {isCopied ? (
                    <CheckCircle2
                      className="h-5 w-5 text-primary"
                      aria-hidden="true"
                    />
                  ) : (
                    <Copy
                      className="h-5 w-5 text-muted-foreground"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>
            </Card>
          );
        })}
      </div>
    </section>
  );
}
