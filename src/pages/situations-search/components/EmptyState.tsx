import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";

export function EmptyState() {
  const t = useT();
  const headingClass = getTextSizeClass("title");
  const bodyClass = getTextSizeClass("body");

  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <h2 className={cn("font-semibold text-foreground mb-2", headingClass)}>
        {t("search.noMatches")}
      </h2>
      <p className={cn("text-muted-foreground", bodyClass)}>
        {t("search.noMatchesHint")}
      </p>
    </div>
  );
}
