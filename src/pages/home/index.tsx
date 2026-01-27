import { useCallback } from "preact/hooks";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { ROUTES } from "@/lib/routes";
import { PageLayout } from "@/components/Layout/PageLayout";
import { Header, QuickRightsCard, ScenarioGrid } from "./components";
import { SCENARIOS } from "./constants";

export function HomePage() {
  const { go } = useNavigate();

  const handleQuickRightsClick = useCallback(() => {
    go(ROUTES.quickRights);
  }, [go]);

  const handleScenarioSelect = useCallback(
    (id: string) => {
      go(ROUTES.scenarioDetail(id));
    },
    [go],
  );

  const handleViewAllScenarios = useCallback(() => {
    go(ROUTES.scenarios);
  }, [go]);

  return (
    <PageLayout>
      <Header title="Know Your Rights" onBack={null} />

      <main className="flex-1 mx-auto w-full max-w-md px-4 py-6 sm:max-w-2xl sm:px-6">
        <div className="mb-8">
          <QuickRightsCard onNavigate={handleQuickRightsClick} />
        </div>

        <ScenarioGrid
          scenarios={SCENARIOS}
          onScenarioSelect={handleScenarioSelect}
          onViewAll={handleViewAllScenarios}
        />

        {/* Extra breathing room at bottom for short viewports */}
        <div className="h-4" aria-hidden="true" />
      </main>
    </PageLayout>
  );
}
