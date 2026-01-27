import { useState, useCallback } from "preact/hooks";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { ROUTES } from "@/lib/routes";
import { PageLayout } from "@/components/Layout/PageLayout";
import { Header } from "@/components/Header/Header";
import { useAccessibility } from "@/context/AccessibilityContext";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import type { SituationContext } from "../situation-detail/types";

import { SearchBar, SituationGroup, EmptyState } from "./components";
import { useSituationSearch } from "./hooks/useSituationSearch";
import { useHomeNavigate } from "@/lib/hooks/useHomeNavigate";
import { BackButton } from "@/components/BackButton";

export default function SituationsIndexPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const { go } = useNavigate();
  const handleHome = useHomeNavigate();
  const { largeTextMode } = useAccessibility();
  const captionClass = getTextSizeClass("caption", largeTextMode);

  const { filteredSituations, hasResults, totalResults } =
    useSituationSearch(searchQuery);

  const handleSituationSelect = useCallback(
    (id: string) => {
      go(ROUTES.situationDetail(id));
    },
    [go],
  );

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
  }, []);

  return (
    <PageLayout>
      <div className="min-h-screen bg-background text-foreground font-sans">
        <Header title="Search situations" onBack={handleHome} />

        <SearchBar value={searchQuery} onChange={handleSearchChange} />

        <main className="mx-auto max-w-md px-4 py-6 sm:max-w-2xl sm:px-6 pb-24">
          Results count when searching
          {searchQuery.trim() && hasResults && (
            <p
              className={cn("text-muted-foreground mb-4", captionClass)}
              aria-live="polite"
            >
              Showing {totalResults} {totalResults === 1 ? "result" : "results"}
            </p>
          )}
          {hasResults ? (
            <div className="space-y-8">
              {Object.entries(filteredSituations).map(
                ([context, situations]) => (
                  <SituationGroup
                    key={context}
                    context={context as SituationContext}
                    situations={situations}
                    onSituationSelect={handleSituationSelect}
                  />
                ),
              )}
            </div>
          ) : (
            <EmptyState onSuggestionClick={handleSearchChange} />
          )}
          <BackButton onBack={handleHome} />
        </main>
      </div>
    </PageLayout>
  );
}
