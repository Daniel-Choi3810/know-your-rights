import { useState } from "react";
import { Shield, ChevronDown } from "lucide-react";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

interface RightsSectionProps {
  rights: string[];
}

export function RightsSection({ rights }: RightsSectionProps) {
  const { largeTextMode } = useAccessibility();
  const captionClass = getTextSizeClass("caption", largeTextMode);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="mb-6 mt-8">
      {/* Section header to distinguish from conditionals */}
      <h3
        className={cn(
          "text-xs uppercase tracking-wide text-muted-foreground/70 mb-2 ml-1",
        )}
      >
        Reference
      </h3>

      <div className="rounded-lg border border-border/50 bg-muted/10 overflow-hidden shadow-sm shadow-gray-200">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-expanded={isOpen}
          className={cn(
            "w-full flex items-center justify-between gap-2",
            "px-4 py-3",
            "transition-colors motion-reduce:transition-none",
            "hover:bg-muted/20",
            "bg-card",
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-primary focus-visible:ring-offset-2",
            isOpen && "border-b border-border/20",
          )}
        >
          <span
            className={cn(
              "font-medium text-muted-foreground flex items-center gap-2",
              captionClass,
            )}
          >
            <Shield
              className="h-4 w-4 text-primary/50 shrink-0"
              aria-hidden="true"
            />
            Know your rights
          </span>
          <ChevronDown
            className={cn(
              "h-4 w-4 text-muted-foreground/60 shrink-0",
              "transition-transform motion-reduce:transition-none",
              isOpen && "rotate-180",
            )}
            aria-hidden="true"
          />
        </button>

        {isOpen && (
          <div className="px-4 py-3">
            <ul className="space-y-1.5">
              {rights.map((right, idx) => (
                <li
                  key={idx}
                  className={cn(
                    "flex gap-2 text-muted-foreground/80 leading-relaxed",
                    captionClass,
                  )}
                >
                  <span className="text-primary/40 shrink-0">•</span>
                  <span>{right}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
