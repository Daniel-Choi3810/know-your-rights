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

export const SITUATION_CONTEXTS: Record<string, string> = {
  home: "At home",
  public: "In public",
  vehicle: "In a vehicle",
  work: "At work",
  custody: "Detained/custody",
  witness: "Helping someone else",
};

export type SituationContext =
  | "home"
  | "public"
  | "vehicle"
  | "work"
  | "custody"
  | "witness";
