export interface ConditionalItem {
  heading: string;
  steps: string[];
}

export interface SituationData {
  title: string;
  checklist: string[];
  scripts: string[];
  conditionals: ConditionalItem[];
  rights: string[];
  context: SituationContext;
}

import type { TranslationKey } from "@/lib/i18n";

export const SITUATION_CONTEXT_KEYS: Record<SituationContext, TranslationKey> = {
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
