import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";

export function EmptyState() {
  const headingClass = getTextSizeClass("title");
  const bodyClass = getTextSizeClass("body");

  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <h2 className={cn("font-semibold text-foreground mb-2", headingClass)}>
        No matches
      </h2>
      <p className={cn("text-muted-foreground", bodyClass)}>
        Try another situation or use Find by word.
      </p>
    </div>
  );
}
