import { useState, useCallback, useMemo } from "preact/hooks";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { ROUTES } from "@/lib/routes";
import { PageLayout } from "@/components/Layout/PageLayout";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import type { SituationContext } from "../situation-detail/types";

import { SearchBar, SituationGroup, EmptyState } from "./components";
import { useSituationSearch } from "./hooks/useSituationSearch";
import { useSituations } from "@/lib/hooks/useContent";

export default function SituationsIndexPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const { go } = useNavigate();
  const captionClass = getTextSizeClass("caption");
  const situations = useSituations();

  const situationIdByTitle = useMemo(() => {
    const mapping: Record<string, string> = {};
    Object.entries(situations).forEach(([id, data]) => {
      mapping[data.title] = id;
    });
    return mapping;
  }, [situations]);

  const { filteredSituations, hasResults, totalResults } =
    useSituationSearch(searchQuery, situations);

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
      <SearchBar value={searchQuery} onChange={handleSearchChange} />

      <main className="mx-auto max-w-md px-4 py-6 sm:max-w-2xl sm:px-6 pb-8">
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
                  situationIdByTitle={situationIdByTitle}
                />
              ),
            )}
          </div>
        ) : (
          <EmptyState onSuggestionClick={handleSearchChange} />
        )}
      </main>
    </PageLayout>
  );
}
