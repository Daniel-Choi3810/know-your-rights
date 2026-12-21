import { PageLayout } from "@/components/Layout/PageLayout";
import { ContentError, ContentLoading } from "@/components/ContentStatus";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { useT } from "@/lib/i18n";
import { ROUTES } from "@/lib/routes";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { ArrowDownCircle, BookOpen, ChevronRight, Info, Shield } from "lucide-react";
import { DirectionalIcon } from "@/components/DirectionalIcon";

import { useRights } from "@/lib/hooks/useContent";
import {
  RememberCard,
  RightsList,
  WalletRightsCardSection,
  WarrantGrid,
} from "./components";

export default function RightsPage() {
  const { go } = useNavigate();
  const t = useT();
  const headingClass = getTextSizeClass("heading");
  const captionClass = getTextSizeClass("caption");
  const bodyClass = getTextSizeClass("body");
  const { data, loading, error, retry } = useRights();

  return (
    <PageLayout>
      <main className="mx-auto max-w-md px-6 sm:max-w-2xl sm:px-6 pb-8">
        <div
          className={cn(
            "sticky z-10",
            "bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80",
            "border-b border-border/30",
            "px-4 py-3 -mx-4 mb-3",
            "sm:px-6 sm:-mx-6",
          )}
        >
          <div className="flex flex-col">
            <div className="flex items-center">
              <div
                className={cn(
                  "min-h-11 px-3 -ms-3",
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
            <p className="italic">{t("rights.subtitle")}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => {
            const reduceMotion = window.matchMedia(
              "(prefers-reduced-motion: reduce)",
            ).matches;
            document.getElementById("wallet-rights-card")?.scrollIntoView({
              behavior: reduceMotion ? "auto" : "smooth",
              block: "start",
            });
          }}
          className={cn(
            "mb-6 w-full min-h-16 px-5 py-4",
            "flex items-center justify-between gap-3",
            "rounded-3xl bg-primary text-primary-foreground shadow-md",
            "font-bold",
            "transition-colors motion-reduce:transition-none",
            "hover:bg-primary/90 active:bg-primary/85",
            "focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-primary focus-visible:ring-offset-2",
            headingClass,
          )}
        >
          <span>{t("walletCard.jump")}</span>
          <ArrowDownCircle className="h-10 w-10 shrink-0" aria-hidden="true" />
        </button>
        {loading && <ContentLoading />}
        {error && <ContentError onRetry={retry} />}
        {data && (
          <>
            <RightsList rights={data.coreRights} />
            <WarrantGrid items={data.searchesAndWarrants} />
            <RememberCard reminders={data.reminders} />
          </>
        )}

        <WalletRightsCardSection />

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
              <DirectionalIcon icon={ChevronRight} className="h-4 w-4 text-muted-foreground" />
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
              <DirectionalIcon icon={ChevronRight} className="h-4 w-4 text-muted-foreground" />
            </button>
          </div>
        </section>
        {/* ✅ Sticky fade that creates the “cutoff” cue */}
        <div className="pointer-events-none sticky bottom-0 h-24 bg-linear-to-t from-background to-transparent" />
      </main>
    </PageLayout>
  );
}
