import {
  InputGroup,
  InputGroupAddon,
  InputGroupInput,
} from "@/components/ui/input-group";
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Search as SearchIcon, X as XIcon } from "lucide-react";

interface SearchDisclosureProps {
  value: string;
  onChange: (value: string) => void;
}

export function SearchDisclosure({ value, onChange }: SearchDisclosureProps) {
  const t = useT();
  return (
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
            aria-label={t("search.placeholder")}
            placeholder={t("search.placeholder")}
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
            aria-label={t("search.clearSearch")}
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
            <span className="sr-only">{t("search.clear")}</span>
          </button>
        )}
      </div>
    </div>
  );
}
