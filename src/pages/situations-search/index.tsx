import { ContentError, ContentLoading } from "@/components/ContentStatus";
import { PageLayout } from "@/components/Layout/PageLayout";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { useT } from "@/lib/i18n";
import { ROUTES } from "@/lib/routes";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useCallback, useMemo, useState } from "preact/hooks";
import type { SituationContext } from "../situation-detail/types";

import { useLanguage } from "@/context/LanguageContext";
import { useSituations } from "@/lib/hooks/useContent";
import {
  EmptyState,
  FilterPills,
  SearchDisclosure,
  SituationCard,
} from "./components";
import { useSituationSearch } from "./hooks/useSituationSearch";
import { withAliasesForSearch } from "./withAliasesForSearch";

export default function SituationsSearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<Set<SituationContext>>(
    new Set(),
  );
  const { go } = useNavigate();
  const t = useT();
  const headingClass = getTextSizeClass("heading");
  const captionClass = getTextSizeClass("caption");
  const { lang } = useLanguage();
  const { data: situations, loading, error, retry } = useSituations();

  const situationsForSearch = useMemo(
    () => (situations ? withAliasesForSearch(situations, lang) : {}),
    [situations, lang],
  );

  const { filteredSituations, hasResults, totalResults } = useSituationSearch(
    searchQuery,
    situationsForSearch,
    activeFilters,
  );

  const handleSituationSelect = useCallback(
    (id: string) => {
      go(ROUTES.situationDetail(id));
    },
    [go],
  );

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
  }, []);

  const handleToggleFilter = useCallback((context: SituationContext) => {
    setActiveFilters((prev) => {
      const next = new Set(prev);
      if (next.has(context)) {
        next.delete(context);
      } else {
        next.add(context);
      }
      return next;
    });
  }, []);

  const handleResetFilters = useCallback(() => {
    setActiveFilters(new Set());
  }, []);

  const isFiltering = activeFilters.size > 0 || searchQuery.trim().length > 0;

  return (
    <PageLayout>
      {/* Sticky filter area — compact, reduced shadow */}
      <div
        className={cn(
          "w-full top-0 z-10",
          "bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80",
          "border-b border-border/30",
          "shadow-sm",
        )}
      >
        <div className="flex flex-col gap-y-2 mx-auto max-w-md px-6 py-3 sm:max-w-2xl sm:px-6">
          <h1 className={cn("font-semibold text-foreground", headingClass)}>
            {t("search.heading")}
          </h1>

          <FilterPills
            filters={activeFilters}
            onToggle={handleToggleFilter}
            onReset={handleResetFilters}
          />
        </div>
      </div>

      <main className="w-full mx-auto max-w-md px-6 py-6 sm:max-w-2xl sm:px-6 pb-8">
        <SearchDisclosure value={searchQuery} onChange={handleSearchChange} />

        {loading && <ContentLoading />}
        {error && <ContentError onRetry={retry} />}

        {situations && (
          <>
            {/* Result count when actively filtering */}
            {isFiltering && hasResults && (
              <p
                className={cn("text-muted-foreground mt-4", captionClass)}
                aria-live="polite"
              >
                {t("search.showingResults")} {totalResults}{" "}
                {totalResults === 1 ? t("search.result") : t("search.results")}
              </p>
            )}

            {searchQuery === "" && (
              <p className={cn("mt-4 mb-2 text-muted-foreground", captionClass)}>
                {t("search.chooseText")}
              </p>
            )}

            {/* Grouped situation cards or empty state */}
            {hasResults ? (
              <div className="mt-2">
                {/* Cards */}
                <div className="space-y-3">
                  {Object.values(filteredSituations)
                    .flat()
                    .map(({ id, situation }) => {
                      return (
                        <SituationCard
                          key={id}
                          title={situation.title}
                          // preview={situation.checklist[0] ?? ""}
                          onClick={() => handleSituationSelect(id)}
                        />
                      );
                    })}
                </div>

                {/* ✅ Sticky fade that creates the “cutoff” cue */}
                <div className="pointer-events-none sticky bottom-0 h-24 bg-linear-to-t from-background to-transparent" />
              </div>
            ) : (
              <EmptyState />
            )}
          </>
        )}
      </main>
    </PageLayout>
  );
}
