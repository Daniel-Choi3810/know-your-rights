import { Search as SearchIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { SEARCH_SUGGESTIONS } from "../constants";

interface EmptyStateProps {
  onSuggestionClick: (query: string) => void;
}

export function EmptyState({ onSuggestionClick }: EmptyStateProps) {
  const { largeTextMode } = useAccessibility();
  const headingClass = getTextSizeClass("title", largeTextMode);
  const bodyClass = getTextSizeClass("body", largeTextMode);

  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <div className="mb-4 p-3 rounded-full bg-muted">
        <SearchIcon
          className="h-6 w-6 text-muted-foreground"
          aria-hidden="true"
        />
      </div>

      <h2 className={cn("font-semibold text-foreground mb-2", headingClass)}>
        No matching situations
      </h2>

      <p className={cn("text-muted-foreground mb-6", bodyClass)}>
        Try searching for:
      </p>

      <div className="flex flex-wrap gap-2 justify-center">
        {SEARCH_SUGGESTIONS.map(({ label, query }) => (
          <Button
            key={query}
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onSuggestionClick(query)}
            className="min-h-11 text-sm"
          >
            {label}
          </Button>
        ))}
      </div>
    </div>
  );
}
