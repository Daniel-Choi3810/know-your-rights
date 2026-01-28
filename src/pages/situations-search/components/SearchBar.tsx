import { Search as SearchIcon, X as XIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  const { largeTextMode } = useAccessibility();
  const captionClass = getTextSizeClass("caption", largeTextMode);

  return (
    <div
      className={cn(
        // Sticky below the header (header is ~92px with py-6)
        "sticky top-19 z-10",
        "bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80",
        "shadow-gray-400 shadow-lg border-blue-300 border-4 rounded-b-2xl",
      )}
    >
      <div className="mx-auto max-w-md px-4 py-3 sm:max-w-2xl sm:px-6">
        {/* Helper text for clarity */}
        <p className={cn("text-muted-foreground mb-2 italic", captionClass)}>
          Type a word like "door", "traffic stop", or "work"
        </p>

        <div className="relative">
          <InputGroup
            className={cn(
              "placeholder: font-semibold border p-2",
              "border-border/50 bg-card",
              "transition-colors motion-reduce:transition-none",
              "hover:border-primary/50",
              // Consistent focus ring pattern
              "has-[[data-slot=input-group-control]:focus-visible]:ring-2",
              "has-[[data-slot=input-group-control]:focus-visible]:ring-primary",
              "has-[[data-slot=input-group-control]:focus-visible]:ring-offset-2",
              "has-[[data-slot=input-group-control]:focus-visible]:border-primary/50",
            )}
          >
            <InputGroupInput
              value={value}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  (e.currentTarget as HTMLInputElement).blur(); // dismiss keyboard on mobile
                }
              }}
              onChange={(e: Event) => {
                onChange((e.target as HTMLInputElement).value);
              }}
              aria-label="Search here"
              placeholder="Search here..."
              enterKeyHint="search"
            />
            <InputGroupAddon>
              <SearchIcon className="h-4 w-4" aria-hidden="true" />
            </InputGroupAddon>
          </InputGroup>

          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              aria-label="Clear search"
              className={cn(
                "absolute right-10 top-1/2 -translate-y-1/2",
                "min-h-11 min-w-11 p-2 rounded-md",
                "text-muted-foreground",
                "transition-colors motion-reduce:transition-none",
                "hover:bg-muted active:bg-muted/70",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
              )}
            >
              <XIcon className="h-4 w-4" aria-hidden="true" />
              <span className="sr-only">Clear</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
