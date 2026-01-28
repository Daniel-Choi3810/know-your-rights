import { useCallback } from "preact/hooks";

/**
 * Centralized route definitions to avoid magic strings throughout the app.
 */
export const ROUTES = {
  home: "/",
  quickRights: "/quick-rights",
  situations: "/situations",
  situationDetail: (id: string) => `/situations/${id}`,
  resources: "/resources",
  about: "/about",
  // Aliases for new IA naming
  search: "/situations",
  rights: "/quick-rights",
} as const;
