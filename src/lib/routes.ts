import { useCallback } from "preact/hooks";

/**
 * Centralized route definitions to avoid magic strings throughout the app.
 */
export const ROUTES = {
  home: "/",
  quickRights: "/quick-rights",
  scenarios: "/scenarios",
  scenarioDetail: (id: string) => `/scenarios/${id}`,
  resources: "/resources",
  about: "/about",
} as const;
