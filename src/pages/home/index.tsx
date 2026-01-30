import { PageLayout } from "@/components/Layout/PageLayout";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { ROUTES } from "@/lib/routes";
import { useCallback } from "preact/hooks";
import { RightsCard, SituationGrid } from "./components";
import { SITUATIONS } from "./constants";

export function HomePage() {
  const { go } = useNavigate();

  const handleRightsClick = useCallback(() => {
    go(ROUTES.rights);
  }, [go]);

  const handleSituationSelect = useCallback(
    (id: string) => {
      go(ROUTES.situationDetail(id));
    },
    [go],
  );

  const handleViewAllSituations = useCallback(() => {
    go(ROUTES.situations);
  }, [go]);

  return (
    <PageLayout>
      <main className="flex-1 mx-auto w-full max-w-md px-6 pt-6 sm:max-w-2xl sm:px-6">
        <div className="mb-8 mt-4">
          <RightsCard onNavigate={handleRightsClick} />
        </div>

        <SituationGrid
          situations={SITUATIONS}
          onSituationSelect={handleSituationSelect}
          onViewAll={handleViewAllSituations}
        />

        {/* Extra breathing room at bottom for short viewports */}
        {/* <div className="h-4" aria-hidden="true" /> */}
        {/* ✅ Spacer so last card can slide under the fade / bottom nav area */}
        {/* <div className="h-[calc(4rem+env(safe-area-inset-bottom)+24px)]" /> */}

        {/* ✅ Sticky fade that creates the “cutoff” cue */}
        <div className="pointer-events-none sticky bottom-0 h-24 bg-linear-to-t from-background to-transparent" />
      </main>
    </PageLayout>
  );
}
