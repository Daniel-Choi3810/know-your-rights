import { Search, X } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div
      className={cn(
        "sticky top-11 z-10",
        "bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80",
        "shadow-sm"
      )}
    >
      <div className="mx-auto max-w-md px-4 py-3 sm:max-w-2xl sm:px-6">
        <div className="relative">
          <InputGroup
            className={cn(
              "border-border/50 bg-card",
              "transition-colors motion-reduce:transition-none",
              "hover:border-primary/50",
              // Consistent focus ring pattern
              "has-[[data-slot=input-group-control]:focus-visible]:ring-2",
              "has-[[data-slot=input-group-control]:focus-visible]:ring-primary",
              "has-[[data-slot=input-group-control]:focus-visible]:ring-offset-2",
              "has-[[data-slot=input-group-control]:focus-visible]:border-primary/50"
            )}
          >
            <InputGroupInput
              value={value}
              onChange={(e: Event) =>
                onChange((e.target as HTMLInputElement).value)
              }
              aria-label="Search scenarios"
              placeholder="Search situations (e.g. traffic stop, work, ICE)"
            />
            <InputGroupAddon>
              <Search className="h-4 w-4" aria-hidden="true" />
            </InputGroupAddon>
          </InputGroup>

          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              aria-label="Clear search"
              className={cn(
                "absolute right-10 top-1/2 -translate-y-1/2",
                "p-1 rounded-md",
                "text-muted-foreground",
                "transition-colors motion-reduce:transition-none",
                "hover:bg-muted active:bg-muted/70",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2"
              )}
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
