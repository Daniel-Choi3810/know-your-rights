import { useCallback, useState } from "preact/hooks";
import { useNavigate } from "@/lib/useNavigate";
import { PageLayout } from "@/components/Layout/PageLayout";
import { Header, QuickRightsCard, ScenarioGrid } from "./components";
import { SCENARIOS } from "./constants";

export function HomePage() {
  const [largeTextMode, setLargeTextMode] = useState(false);
  const { go } = useNavigate();

  const handleToggleLargeText = useCallback(() => {
    setLargeTextMode((prev) => !prev);
  }, []);

  const handleQuickRightsClick = useCallback(() => {
    go("/quick-rights");
  }, [go]);

  const handleScenarioSelect = useCallback(
    (id: string) => {
      go(`/scenarios/${id}`);
    },
    [go]
  );

  const handleViewAllScenarios = useCallback(() => {
    go("/scenarios");
  }, [go]);

  return (
    <PageLayout>
      <Header
        largeTextMode={largeTextMode}
        onToggleLargeText={handleToggleLargeText}
      />

      <main className="flex-1 mx-auto w-full max-w-md px-4 py-6 sm:max-w-2xl sm:px-6">
        <div className="mb-8">
          <QuickRightsCard
            largeTextMode={largeTextMode}
            onNavigate={handleQuickRightsClick}
          />
        </div>

        <ScenarioGrid
          scenarios={[...SCENARIOS]}
          largeTextMode={largeTextMode}
          onScenarioSelect={handleScenarioSelect}
          onViewAll={handleViewAllScenarios}
        />
      </main>
    </PageLayout>
  );
}
