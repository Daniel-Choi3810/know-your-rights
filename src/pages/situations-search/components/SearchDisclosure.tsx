import { ChevronDown, Search as SearchIcon, X as XIcon } from "lucide-react";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useState } from "preact/hooks";

interface SearchDisclosureProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchDisclosure({ value, onChange }: SearchDisclosureProps) {
  const captionClass = getTextSizeClass("caption");
  const [isOpen, setIsOpen] = useState(false);
  return (
    <details
      className="rounded-lg border border-gray-300 shadow"
      onToggle={(e) => setIsOpen((e.currentTarget as HTMLDetailsElement).open)}
      open={isOpen}
    >
      <summary
        className={cn(
          "cursor-pointer select-none",
          "flex items-center gap-2 px-4",
          "min-h-11",
          "text-muted-foreground",
          "transition-colors motion-reduce:transition-none",
          "hover:text-foreground",
          "focus-visible:outline-none focus-visible:ring-2",
          "focus-visible:ring-primary focus-visible:ring-offset-2",
          "rounded-lg",
          captionClass,
        )}
      >
        {/* <SearchIcon className="h-4 w-4 shrink-0" aria-hidden="true" /> */}
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 transition-transform motion-reduce:transition-none",
            isOpen && "rotate-180",
          )}
          aria-hidden="true"
        />
        Find by word (optional)
      </summary>

      <div className="px-4 pb-4 pt-2">
        <div className="relative">
          <InputGroup
            className={cn(
              "border border-gray-500 p-2",
              "bg-card",
              "transition-colors motion-reduce:transition-none",
              "hover:border-primary/50",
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
                  (e.currentTarget as HTMLInputElement).blur();
                }
              }}
              onChange={(e: Event) => {
                onChange((e.target as HTMLInputElement).value);
              }}
              aria-label="Search by word"
              placeholder="Search by word…"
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
                "min-h-11 min-w-11 rounded-md p-2",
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
    </details>
  );
}
