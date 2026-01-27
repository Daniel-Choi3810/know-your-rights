import { useState, useCallback } from "preact/hooks";
import { useNavigate } from "@/lib/useNavigate";
import { ROUTES } from "@/lib/routes";
import { PageLayout } from "@/components/Layout/PageLayout";
import { Header } from "@/components/Header";
import type { ScenarioContext } from "../scenario-detail/types";

import { SearchBar, ScenarioGroup, EmptyState } from "./components";
import { useScenarioSearch } from "./hooks/useScenarioSearch";

export default function ScenariosIndexPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const { go } = useNavigate();

  const { filteredScenarios, hasResults } = useScenarioSearch(searchQuery);

  const handleScenarioSelect = useCallback(
    (id: string) => {
      go(ROUTES.scenarioDetail(id));
    },
    [go]
  );

  const handleSearchChange = useCallback((value: string) => {
    setSearchQuery(value);
  }, []);

  return (
    <PageLayout>
      <div className="min-h-screen bg-background text-foreground font-sans">
        <Header title="Scenarios" />

        <SearchBar value={searchQuery} onChange={handleSearchChange} />

        <main className="mx-auto max-w-md px-4 py-6 sm:max-w-2xl sm:px-6 pb-24">
          {hasResults ? (
            <div className="space-y-8">
              {Object.entries(filteredScenarios).map(([context, scenarios]) => (
                <ScenarioGroup
                  key={context}
                  context={context as ScenarioContext}
                  scenarios={scenarios}
                  onScenarioSelect={handleScenarioSelect}
                />
              ))}
            </div>
          ) : (
            <EmptyState onSuggestionClick={handleSearchChange} />
          )}
        </main>
      </div>
    </PageLayout>
  );
}
