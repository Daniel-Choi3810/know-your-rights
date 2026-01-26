import { useEffect, useState } from "react";
import { useRoute } from "preact-iso";

import { PageLayout } from "@/components/Layout/PageLayout";
import { useNavigate } from "@/lib/useNavigate";
import { ROUTES } from "@/lib/routes";

import {
  Header,
  Checklist,
  ScriptCards,
  ConditionalAccordion,
  RightsSection,
  ActionButtons,
} from "./components";
import { SCENARIO_DATA, DEFAULT_SCENARIO_ID } from "./constants";

export function ScenarioDetailPage() {
  const { params } = useRoute();
  const { go } = useNavigate();

  const scenarioId = params.id ?? DEFAULT_SCENARIO_ID;
  const scenario =
    SCENARIO_DATA[scenarioId] ?? SCENARIO_DATA[DEFAULT_SCENARIO_ID];

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [copiedScript, setCopiedScript] = useState<string | null>(null);

  // Reset checklist when scenario changes
  useEffect(() => {
    setCheckedItems({});
  }, [scenarioId]);

  const handleBack = () => {
    if (window.history.length > 1) {
      history.back();
    } else {
      go(ROUTES.home);
    }
  };

  const handleToggleChecklistItem = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopyScript = (script: string) => {
    try {
      navigator.clipboard?.writeText(script);
    } catch {
      // Clipboard API not available
    }
    setCopiedScript(script);
    setTimeout(() => setCopiedScript(null), 2000);
  };

  const handleMoreDetails = () => {
    go(ROUTES.resources);
  };

  const handleEmergencyChecklist = () => {
    go(ROUTES.quickRights);
  };
  useEffect(() => {
    if (!copiedScript) return;
    const timer = setTimeout(() => setCopiedScript(null), 2000);
    return () => clearTimeout(timer);
  }, [copiedScript]);

  return (
    <PageLayout>
      <div className="min-h-screen bg-background text-foreground font-sans">
        <Header title={scenario.title} onBack={handleBack} />

        <main className="mx-auto max-w-md px-4 py-6 sm:max-w-2xl sm:px-6 pb-24">
          <Checklist
            items={scenario.checklist}
            checkedItems={checkedItems}
            onToggle={handleToggleChecklistItem}
            scenarioId={scenarioId}
          />

          <ScriptCards
            scripts={scenario.scripts}
            copiedScript={copiedScript}
            onCopy={handleCopyScript}
          />

          <ConditionalAccordion conditionals={scenario.conditionals} />

          <RightsSection rights={scenario.rights} />

          <ActionButtons
            onMoreDetails={handleMoreDetails}
            onEmergencyChecklist={handleEmergencyChecklist}
          />
        </main>
      </div>
    </PageLayout>
  );
}
