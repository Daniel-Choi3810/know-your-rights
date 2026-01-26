import { Badge } from "@/components/ui/badge";
import { Type as TypeIcon } from "lucide-react";

interface HeaderProps {
  largeTextMode: boolean;
  onToggleLargeText: () => void;
}

export function Header({ largeTextMode, onToggleLargeText }: HeaderProps) {
  const headingClass = largeTextMode ? "text-2xl" : "text-xl";

  return (
    <header className="sticky top-0 z-10 border-b border-border bg-card/95 backdrop-blur supports-backdrop-filter:bg-card/60">
      <div className="mx-auto max-w-md px-4 py-4 sm:max-w-2xl sm:px-6">
        <div className="flex items-start justify-between gap-3">
          <h1 className={`font-semibold text-foreground ${headingClass}`}>
            Know Your Rights
          </h1>

          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="text-xs font-medium text-muted-foreground"
            >
              ✓ Offline
            </Badge>

            <button
              type="button"
              onClick={onToggleLargeText}
              aria-label="Toggle large text mode"
              aria-pressed={largeTextMode}
              className="rounded-md p-1.5 transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              <TypeIcon className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
