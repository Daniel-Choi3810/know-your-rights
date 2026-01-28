import { useCallback, useEffect, useState } from "react";
import { useRoute } from "preact-iso";

import { PageLayout } from "@/components/Layout/PageLayout";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { ROUTES } from "@/lib/routes";

import {
  Header,
  Checklist,
  ScriptCards,
  ConditionalAccordion,
  RightsSection,
  ActionButtons,
} from "./components";
import { DEFAULT_SITUATION_ID } from "./constants";
import { useBackNavigate } from "@/lib/hooks/useBackNavigate";
import { useSituations } from "@/lib/hooks/useContent";

export function SituationDetailPage() {
  const { params } = useRoute();
  const { go } = useNavigate();
  const handleBack = useBackNavigate();
  const situations = useSituations();
  const situationId = params.id ?? DEFAULT_SITUATION_ID;
  const situation =
    situations[situationId] ?? situations[DEFAULT_SITUATION_ID];

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [copiedScript, setCopiedScript] = useState<string | null>(null);

  // Reset checklist when situation changes
  useEffect(() => {
    setCheckedItems({});
  }, [situationId]);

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
        <Header title={situation.title} onBack={handleBack} />

        <main className="mx-auto max-w-md px-4 py-6 sm:max-w-2xl sm:px-6 pb-24">
          <Checklist
            items={situation.checklist}
            checkedItems={checkedItems}
            onToggle={handleToggleChecklistItem}
            situationId={situationId}
          />

          <ScriptCards
            scripts={situation.scripts}
            copiedScript={copiedScript}
            onCopy={handleCopyScript}
          />

          <ConditionalAccordion conditionals={situation.conditionals} />

          <RightsSection rights={situation.rights} />

          <ActionButtons
            onMoreDetails={handleMoreDetails}
            onEmergencyChecklist={handleEmergencyChecklist}
            onBack={handleBack}
          />
        </main>
      </div>
    </PageLayout>
  );
}
