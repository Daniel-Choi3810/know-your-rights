// src/components/AmendmentsBadge/AmendmentsBadge.tsx
import { useT } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import type { ComponentChildren } from "preact";

type Amendment = "1st" | "2nd" | "3rd" | "4th" | "5th" | "6th" | "8th" | "14th";

const ORDER: readonly Amendment[] = [
  "1st",
  "2nd",
  "3rd",
  "4th",
  "5th",
  "6th",
  "8th",
  "14th",
];

function isAmendment(value: string): value is Amendment {
  return ORDER.some((amendment) => amendment === value);
}

function sortAmendments(amendments: readonly string[]): string[] {
  const set = new Set(amendments);
  const known = ORDER.filter((a) => set.has(a));
  const unknown = amendments.filter((a) => !isAmendment(a));
  return [...known, ...unknown];
}

function labelFor(a: string) {
  // Keep it short for badge text, but readable to SR users via aria-label.
  return a;
}

function srLabel(amendments: readonly string[]) {
  // Example: "U.S. Constitution amendments: 4th, 5th, 14th"
  return `U.S. Constitution amendments: ${amendments.join(", ")}`;
}

export function AmendmentsBadge({
  amendments,
  className,
}: {
  amendments: readonly string[] | undefined;
  className?: string;
  prefix?: ComponentChildren; // optional, e.g. "Const."
}) {
  const t = useT();
  const list = (amendments ?? []).filter(Boolean);
  if (list.length === 0) return null;

  const sorted = sortAmendments(list);
  const plural = sorted.length > 1;

  return (
    <div
      className={cn(
        "flex flex-wrap items-center gap-1.5",
        "text-muted-foreground",
        className,
      )}
      aria-label={srLabel(sorted)}
      role="group"
    >
      {sorted.map((a) => (
        <span
          key={a}
          className={cn(
            // pill
            "inline-flex items-center rounded-full",
            "px-2 py-0.5",
            // typography
            "text-[11px] leading-4 font-medium",
            // quiet styling
            "border border-border/90 bg-card/40",
          )}
          aria-label={`${a} Amendment`}
          title={`${a} Amendment`}
        >
          {labelFor(a)}
        </span>
      ))}

      <span className="ms-1 text-[11px] leading-4 text-muted-foreground">
        {plural ? t("rights.amendments") : t("rights.amendment")}
      </span>
    </div>
  );
}
