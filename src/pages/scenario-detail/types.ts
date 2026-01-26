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
}
