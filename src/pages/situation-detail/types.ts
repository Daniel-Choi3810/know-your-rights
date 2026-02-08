/** A single bullet-point inside a conditional or checklist step. */
export interface StepItem {
  text: string;
  /** Optional "exact words" phrase — key into SCRIPT_REGISTRY for translated meanings. */
  script?: string;
}

/** A checklist step that may carry an inline script and/or conditional branches. */
export interface ChecklistStep extends StepItem {
  conditionals?: ConditionalItem[];
  note?: string;
}

export interface ActionMeta {
  type: string;
  to: string;
}

export interface RememberItem {
  items: string[];
}

export interface ActionMeta {
  type: string;
  to: string;
}

export interface ConditionalItem {
  heading: string;
  action?: ActionMeta;
  steps: StepItem[];
  children?: ConditionalItem[];
  // TODO: deeper nesting (>2 levels) is ignored by the renderer
}

export interface SituationData {
  title: string;
  checklist: ChecklistStep[];
  context: SituationContext;
  remember: RememberItem;
}

/** Normalised view-model consumed by the Checklist renderer. */
export interface InlineFlowStep {
  text: string;
  script?: string;
  conditionals: ConditionalItem[];
  note?: string;
}

import type { TranslationKey } from "@/lib/i18n";

export const SITUATION_CONTEXT_KEYS: Record<SituationContext, TranslationKey> =
  {
    home: "context.home",
    public: "context.public",
    vehicle: "context.vehicle",
    work: "context.work",
    custody: "context.custody",
    witness: "context.witness",
  };

export type SituationContext =
  | "home"
  | "public"
  | "vehicle"
  | "work"
  | "custody"
  | "witness";
