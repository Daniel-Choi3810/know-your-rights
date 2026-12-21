import { useRoute } from "preact-iso";
import { useEffect, useMemo, useState } from "preact/hooks";

import { ContentError, ContentLoading } from "@/components/ContentStatus";
import { PageLayout } from "@/components/Layout/PageLayout";
import { SecondaryPageHeader } from "@/components/SecondaryPageHeader";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/LanguageContext";
import { trackEvent, type ShareMethod } from "@/lib/analytics";
import { useBackNavigate } from "@/lib/hooks/useBackNavigate";
import { useSituations } from "@/lib/hooks/useContent";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { useScriptAudio } from "@/lib/hooks/useScriptAudio";
import { useT } from "@/lib/i18n";
import { ROUTES } from "@/lib/routes";
import type { CanonicalSituationId } from "@/lib/scripts";
import { buildShareUrl } from "@/lib/share";
import { RememberCard } from "@/pages/rights/components/RememberCard";
import { NotFoundPage } from "../_404";
import { buildInlineFlow } from "./buildInlineFlow";
import { ActionButtons, Checklist } from "./components";
import { resolveSituation } from "./resolveSituation";

function isAbortError(error: unknown): boolean {
  return (
    typeof error === "object" &&
    error !== null &&
    "name" in error &&
    error.name === "AbortError"
  );
}

async function copyShareUrl(url: string): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(url);
      return true;
    }
  } catch {
    // Clipboard API unavailable or denied
  }
  return false;
}

export function SituationDetailPage() {
  const { params } = useRoute();
  const { go } = useNavigate();
  const { lang } = useLanguage();

  const t = useT();
  const handleBack = useBackNavigate();
  const { data: situations, loading, error, retry } = useSituations();

  const situationId = params.id ?? "";

  const resolved = useMemo(
    () =>
      situations ? resolveSituation(situations, situationId, lang) : null,
    [situations, situationId, lang],
  );

  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [copiedScript, setCopiedScript] = useState<string | null>(null);
  const [linkCopied, setLinkCopied] = useState(false);
  const { speakingId, play, stop } = useScriptAudio();

  // Reset checklist and stop speech when situation (or alias) changes
  useEffect(() => {
    setCheckedItems({});
    setLinkCopied(false);
    stop();
  }, [situationId]);

  // Clear copied state after delay
  useEffect(() => {
    if (!copiedScript) return;
    const timer = setTimeout(() => setCopiedScript(null), 2000);
    return () => clearTimeout(timer);
  }, [copiedScript]);

  useEffect(() => {
    if (!linkCopied) return;
    const timer = setTimeout(() => setLinkCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [linkCopied]);

  // Build the inline flow: steps + inline scripts + inline conditionals
  const flowSteps = useMemo(
    () => (resolved ? buildInlineFlow(resolved.situation.checklist) : []),
    [resolved],
  );

  const handleToggleChecklistItem = (key: string) => {
    setCheckedItems((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleCopyScript = async (script: string) => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(script);
        copied = true;
      }
    } catch {
      // Clipboard API unavailable or denied
    }
    if (!copied) {
      const ta = document.createElement("textarea");
      ta.value = script;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand("copy"); copied = true; } catch { /* noop */ }
      document.body.removeChild(ta);
    }
    if (copied) setCopiedScript(script);
  };

  const handleShare = async (
    canonicalId: CanonicalSituationId,
    title: string,
  ) => {
    const shareUrl = buildShareUrl(ROUTES.situationDetail(canonicalId), lang);

    const trackShare = (method: ShareMethod) => {
      trackEvent("situation_shared", { lang, id: canonicalId, method });
    };

    if (typeof navigator.share === "function") {
      try {
        await navigator.share({ title, url: shareUrl });
        trackShare("native");
        return;
      } catch (shareError: unknown) {
        if (isAbortError(shareError)) return;
      }
    }

    const copied = await copyShareUrl(shareUrl);
    if (copied) {
      setLinkCopied(true);
      trackShare("clipboard");
    }
  };

  const handleMoreDetails = () => {
    go(ROUTES.resources);
  };

  const handleEmergencyChecklist = () => {
    go(ROUTES.rights);
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="min-h-screen bg-background text-foreground font-sans">
          <main className="mx-auto max-w-md px-6 sm:max-w-2xl sm:px-6 pb-12">
            <SecondaryPageHeader title={t("detail.header")} onBack={handleBack} />
            <ContentLoading />
          </main>
        </div>
      </PageLayout>
    );
  }

  if (error) {
    return (
      <PageLayout>
        <div className="min-h-screen bg-background text-foreground font-sans">
          <main className="mx-auto max-w-md px-6 sm:max-w-2xl sm:px-6 pb-12">
            <SecondaryPageHeader title={t("detail.header")} onBack={handleBack} />
            <ContentError onRetry={retry} />
          </main>
        </div>
      </PageLayout>
    );
  }

  if (!situations || !resolved) {
    return <NotFoundPage />;
  }

  const { situation, title, canonicalId } = resolved;

  return (
    <PageLayout>
      <div className="min-h-screen bg-background text-foreground font-sans">
        <main className="mx-auto max-w-md px-6 sm:max-w-2xl sm:px-6 pb-12">
          <SecondaryPageHeader title={t("detail.header")} onBack={handleBack} />
          <div className="mb-4 flex items-center justify-end gap-3">
            <div aria-live="polite" aria-atomic="true" className="sr-only">
              {linkCopied ? t("detail.linkCopied") : ""}
            </div>
            {linkCopied && (
              <p className="text-sm text-muted-foreground">{t("detail.linkCopied")}</p>
            )}
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                void handleShare(canonicalId, title);
              }}
              className="min-h-11 rounded-xl"
            >
              {t("detail.share")}
            </Button>
          </div>
          <Checklist
            steps={flowSteps}
            checkedItems={checkedItems}
            onToggle={handleToggleChecklistItem}
            situationId={situationId}
            canonicalSituationId={canonicalId}
            situationTitle={title}
            copiedScript={copiedScript}
            onCopy={handleCopyScript}
            speakingId={speakingId}
            onSpeak={play}
            onStopSpeaking={stop}
          />
          <RememberCard reminders={situation.remember?.items ?? []} />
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
