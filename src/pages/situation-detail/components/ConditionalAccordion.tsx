import { AccordionItem } from "@/components/Accordion";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { useT } from "@/lib/i18n";
import { ROUTES } from "@/lib/routes";
import type { CanonicalSituationId } from "@/lib/scripts";
import { getTextSizeClass } from "@/lib/textSize";
import { cn } from "@/lib/utils";
import { Lightbulb } from "lucide-react";
import { useCallback, useState } from "preact/hooks";
import type { ConditionalItem } from "../types";
import { InlineScript } from "./InlineScript";

interface ConditionalAccordionProps {
  conditionals: ConditionalItem[];
  /** Hide the section heading when rendered inline under a step. */
  inline?: boolean;
  /** Controlled open index — if provided, component is controlled. */
  openItemId?: number | null;
  /** Callback for controlled mode. */
  onOpenChange?: (idx: number | null) => void;
  /** Script copy state (for inline script cards inside conditionals). */
  copiedScript?: string | null;
  /** Script copy handler. */
  onCopy?: (script: string) => void;
  /** Canonical situation id for privacy-safe analytics. */
  situationId: CanonicalSituationId;
  /** Prefix for constructing unique script card IDs. */
  scriptIdPrefix?: string;
  /** The unique ID of the card currently being spoken, or null. */
  speakingId?: string | null;
  /** Start playing audio by card ID. */
  onSpeak?: (id: string, audioSrc: string) => void;
  /** Stop current playback. */
  onStopSpeaking?: () => void;
}

export function ConditionalAccordion({
  conditionals,
  openItemId,
  onOpenChange,
  copiedScript,
  onCopy,
  situationId,
  scriptIdPrefix,
  speakingId,
  onSpeak,
  onStopSpeaking,
}: ConditionalAccordionProps) {
  const t = useT();
  const headingClass = getTextSizeClass("heading");
  const bodyClass = getTextSizeClass("body");

  // Internal state for uncontrolled mode
  const [internalOpen, setInternalOpen] = useState<number | null>(null);
  const isControlled = openItemId !== undefined;
  const openIndex = isControlled ? openItemId : internalOpen;

  const handleToggle = (idx: number) => {
    const next = openIndex === idx ? null : idx;
    if (isControlled) {
      onOpenChange?.(next);
    } else {
      setInternalOpen(next);
    }
  };

  if (conditionals.length === 0) return null;

  return (
    <section className={"mb-6"}>
      {
        <div
          className={cn(
            "text-muted-foreground mb-3 flex items-center gap-2",
            headingClass,
          )}
        >
          <Lightbulb
            className="h-5 w-5 text-primary/70 shrink-0"
            aria-hidden="true"
          />
          <p className="text-lg">{t("detail.conditionalsHeading")}</p>
        </div>
      }

      <div className="space-y-1.5">
        {conditionals.map((conditional, idx) => (
          <ConditionalAccordionItem
            key={idx}
            conditional={conditional}
            isOpen={openIndex === idx}
            onToggle={() => handleToggle(idx)}
            bodyClass={bodyClass}
            copiedScript={copiedScript}
            onCopy={onCopy}
            situationId={situationId}
            scriptIdPrefix={`${scriptIdPrefix ?? ""}-c-${idx}`}
            speakingId={speakingId}
            onSpeak={onSpeak}
            onStopSpeaking={onStopSpeaking}
            depth={0}
          />
        ))}
      </div>
    </section>
  );
}

// ── Recursive accordion item (max depth = 2) ────────────────────────

interface ConditionalAccordionItemProps {
  conditional: ConditionalItem;
  isOpen: boolean;
  onToggle: () => void;
  bodyClass: string;
  copiedScript?: string | null;
  onCopy?: (script: string) => void;
  situationId: CanonicalSituationId;
  scriptIdPrefix: string;
  speakingId?: string | null;
  onSpeak?: (id: string, audioSrc: string) => void;
  onStopSpeaking?: () => void;
  depth: number;
}

function ConditionalAccordionItem({
  conditional,
  isOpen,
  onToggle,
  bodyClass,
  copiedScript,
  onCopy,
  situationId,
  scriptIdPrefix,
  speakingId,
  onSpeak,
  onStopSpeaking,
  depth,
}: ConditionalAccordionItemProps) {
  // Nested single-open state (independent from parent)
  const [nestedOpen, setNestedOpen] = useState<number | null>(null);
  // Single-open script state within this conditional's step list
  const [openScriptIdx, setOpenScriptIdx] = useState<number | null>(null);
  const t = useT();
  const { go } = useNavigate();
  const handleSituationSelect = useCallback(
    (id: string) => {
      go(ROUTES.situationDetail(id));
    },
    [go],
  );
  const isDetainedRoute =
    conditional?.action?.type === "route" &&
    conditional?.action?.to === "detained";

  return (
    <AccordionItem
      isOpen={isOpen}
      onToggle={onToggle}
      trigger={
        <span className={cn("font-normal text-foreground", bodyClass)}>
          {conditional.heading}
        </span>
      }
      className="border border-border/30 rounded-md bg-card shadow-sm shadow-gray-300"
      triggerClassName="px-3 py-2 rounded-md"
      triggerOpenClassName="bg-primary/5 font-medium text-primary"
      contentClassName="px-3 pt-3 pb-4 border-t border-border/30 bg-muted/10"
    >
      {isDetainedRoute ? (
        <button
          type="button"
          className="bg-secondary text-secondary-foreground border-2 rounded-3xl px-4"
          onClick={() => handleSituationSelect("detained")}
        >
          {t("detail.navigateDetained")} <span className="rtl:-scale-x-100 inline-block">→</span>
        </button>
      ) : (
        <div>
          <p className="mb-2 text-muted-foreground font-medium tracking-wide">
            {t("detail.then")}
          </p>
          {/* Steps — each step may have an optional per-step script toggle */}
          <ul className="flex flex-col gap-y-1">
            {conditional.steps.map((step, stepIdx) => {
              const hasScript = !!step.script && !!onCopy;
              return (
                <li key={stepIdx}>
                  <div
                    className={cn(
                      "flex gap-3 text-foreground leading-relaxed",
                      bodyClass,
                    )}
                  >
                    <span className="text-primary font-bold shrink-0">
                      &bull;
                    </span>
                    <span>{step.text}</span>
                  </div>
                  {hasScript && (
                    <div className="mx-5">
                      <InlineScript
                        script={step.script!}
                        situationId={situationId}
                        scriptId={`${scriptIdPrefix}-s-${stepIdx}`}
                        copiedScript={copiedScript ?? null}
                        onCopy={onCopy!}
                        isOpen={openScriptIdx === stepIdx}
                        onToggle={() =>
                          setOpenScriptIdx((prev) =>
                            prev === stepIdx ? null : stepIdx,
                          )
                        }
                        speakingId={speakingId ?? null}
                        onSpeak={onSpeak ?? (() => {})}
                        onStopSpeaking={onStopSpeaking ?? (() => {})}
                      />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          {/* Nested conditionals — max depth = 1 (parent + child) */}
          {depth < 1 &&
            conditional.children &&
            conditional.children.length > 0 && (
              <div className="mt-3 space-y-1.5 rounded-md border border-border/40 bg-muted/20 p-2">
                {conditional.children.map((child, cIdx) => (
                  <ConditionalAccordionItem
                    key={cIdx}
                    conditional={child}
                    isOpen={nestedOpen === cIdx}
                    onToggle={() =>
                      setNestedOpen(nestedOpen === cIdx ? null : cIdx)
                    }
                    bodyClass={bodyClass}
                    copiedScript={copiedScript}
                    onCopy={onCopy}
                    situationId={situationId}
                    scriptIdPrefix={`${scriptIdPrefix}-n-${cIdx}`}
                    speakingId={speakingId}
                    onSpeak={onSpeak}
                    onStopSpeaking={onStopSpeaking}
                    depth={depth + 1}
                  />
                ))}
              </div>
            )}
        </div>
      )}
      {/* TODO: if depth >= 1 and children exist, deeper nesting is silently ignored */}
    </AccordionItem>
  );
}
