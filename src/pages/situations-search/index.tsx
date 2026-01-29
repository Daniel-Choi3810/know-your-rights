import { useState, useCallback, useMemo } from "preact/hooks";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { ROUTES } from "@/lib/routes";
import { PageLayout } from "@/components/Layout/PageLayout";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { useT } from "@/lib/i18n";
import type { SituationContext } from "../situation-detail/types";

import {
  FilterPills,
  SearchDisclosure,
  SituationGroup,
  EmptyState,
} from "./components";
import { useSituationSearch } from "./hooks/useSituationSearch";
import { useSituations } from "@/lib/hooks/useContent";
import { SITUATIONS } from "../home/constants";

export default function SituationsSearchPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<Set<SituationContext>>(
    new Set(),
  );
  const { go } = useNavigate();
  const t = useT();
  const headingClass = getTextSizeClass("heading");
  const captionClass = getTextSizeClass("caption");
  const situations = useSituations();

  const situationIdByTitle = useMemo(() => {
    const mapping: Record<string, string> = {};
    Object.entries(situations).forEach(([id, data]) => {
      mapping[data.title] = id;
    });
    return mapping;
  }, [situations]);

  const { filteredSituations, hasResults, totalResults } = useSituationSearch(
    searchQuery,
    situations,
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
          "sticky top-19 z-10",
          "bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80",
          "border-b border-border/30",
          "shadow-sm",
        )}
      >
        <div className="flex flex-col mx-auto max-w-md px-4 py-3 sm:max-w-2xl sm:px-6">
          <h1 className={cn("font-semibold text-foreground", headingClass)}>
            {t("search.heading")}
          </h1>

          <span className="text-gray-600 italic mb-2 ">
            {t("search.moreOptions")}
          </span>

          <FilterPills
            filters={activeFilters}
            onToggle={handleToggleFilter}
            onReset={handleResetFilters}
          />
        </div>
      </div>

      <main className="mx-auto max-w-md px-4 py-6 sm:max-w-2xl sm:px-6 pb-8">
        {/* Secondary: collapsible word search */}
        <SearchDisclosure value={searchQuery} onChange={handleSearchChange} />

        {/* Result count when actively filtering */}
        {isFiltering && hasResults && (
          <p
            className={cn("text-muted-foreground mt-4", captionClass)}
            aria-live="polite"
          >
            {t("search.showingResults")} {totalResults} {totalResults === 1 ? t("search.result") : t("search.results")}
          </p>
        )}

        {/* Grouped situation cards or empty state */}
        {hasResults ? (
          <div className="mt-6 space-y-8">
            {Object.entries(filteredSituations).map(
              ([context, contextSituations]) => (
                <SituationGroup
                  key={context}
                  context={context as SituationContext}
                  situations={contextSituations}
                  onSituationSelect={handleSituationSelect}
                  situationIdByTitle={situationIdByTitle}
                />
              ),
            )}
          </div>
        ) : (
          <EmptyState />
        )}
      </main>
    </PageLayout>
  );
}
