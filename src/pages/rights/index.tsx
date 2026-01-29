import { PageLayout } from "@/components/Layout/PageLayout";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";
import { BookOpen, Info, ChevronRight, Shield } from "lucide-react";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { ROUTES } from "@/lib/routes";

import { RightsList, WarrantGrid, RememberCard } from "./components";
import { useRights } from "@/lib/hooks/useContent";
import { useBackNavigate } from "@/lib/hooks/useBackNavigate";

export default function RightsPage() {
  const { go } = useNavigate();
  const t = useT();
  const headingClass = getTextSizeClass("heading");
  const captionClass = getTextSizeClass("caption");
  const bodyClass = getTextSizeClass("body");
  const { coreRights, searchesAndWarrants, reminders } = useRights();

  return (
    <PageLayout>
      <main className="mx-auto max-w-md px-4 sm:max-w-2xl sm:px-6 pb-8">
        <div
          className={cn(
            "sticky z-10",
            "bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80",
            "border-b border-border/30",
            "px-4 py-3 -mx-4 mb-6",
            "sm:px-6 sm:-mx-6",
          )}
        >
          <div className="flex flex-col">
            <div className="flex items-center">
              <div
                className={cn(
                  "min-h-11 px-3 -ml-3",
                  "flex items-center gap-1",
                  "text-muted-foreground font-medium",
                )}
              >
                <Shield className="h-6 w-6 text-primary" aria-hidden="true" />
              </div>
              <h1 className={cn("font-semibold text-foreground", headingClass)}>
                {t("rights.title")}
              </h1>
            </div>
            <p className="italic">
              {t("rights.subtitle")}
            </p>
          </div>
        </div>
        <RightsList rights={coreRights} />
        <WarrantGrid items={searchesAndWarrants} />
        <RememberCard reminders={reminders} />

        {/* More help section */}
        <section className="mt-10 pt-6 border-t border-border/50">
          <h2
            className={cn(
              "text-muted-foreground font-medium mb-4",
              captionClass,
            )}
          >
            {t("rights.moreHelp")}
          </h2>
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => go(ROUTES.resources)}
              className={cn(
                "w-full min-h-11 px-4 py-3 rounded-lg",
                "flex items-center justify-between gap-3",
                "bg-muted/30 text-foreground shadow-lg border border-gray-200",
                "transition-colors motion-reduce:transition-none",
                "active:bg-muted/50",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
                bodyClass,
              )}
            >
              <span className="flex items-center gap-3">
                <BookOpen
                  className="h-5 w-5 text-muted-foreground"
                  aria-hidden="true"
                />
                {t("nav.resources")}
              </span>
              <ChevronRight
                className="h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              onClick={() => go(ROUTES.about)}
              className={cn(
                "w-full min-h-11 px-4 py-3 rounded-lg",
                "flex items-center justify-between gap-3",
                "bg-muted/30 text-foreground shadow-lg border border-gray-200",
                "transition-colors motion-reduce:transition-none",
                "active:bg-muted/50",
                "focus-visible:outline-none focus-visible:ring-2",
                "focus-visible:ring-primary focus-visible:ring-offset-2",
                bodyClass,
              )}
            >
              <span className="flex items-center gap-3">
                <Info
                  className="h-5 w-5 text-muted-foreground"
                  aria-hidden="true"
                />
                {t("nav.about")}
              </span>
              <ChevronRight
                className="h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
            </button>
          </div>
        </section>
      </main>
    </PageLayout>
  );
}
