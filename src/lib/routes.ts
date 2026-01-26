/**
 * Centralized route definitions to avoid magic strings throughout the app.
 */
export const ROUTES = {
  home: "/",
  quickRights: "/quick-rights",
  scenarios: "/scenarios",
  scenarioDetail: (id: string) => `/scenarios/${id}`,
  resources: "/resources",
  settings: "/settings",
} as const;
