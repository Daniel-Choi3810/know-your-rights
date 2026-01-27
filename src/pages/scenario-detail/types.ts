export interface ConditionalItem {
  heading: string;
  steps: string[];
}

export interface ScenarioData {
  title: string;
  checklist: string[];
  scripts: string[];
  conditionals: ConditionalItem[];
  rights: string[];
  context: ScenarioContext;
}

export const SCENARIO_CONTEXTS: Record<string, string> = {
  home: "At home",
  public: "In public",
  vehicle: "In a vehicle",
  work: "At work",
  custody: "Detained/custody",
  witness: "Helping someone else",
};

export type ScenarioContext =
  | "home"
  | "public"
  | "vehicle"
  | "work"
  | "custody"
  | "witness";
