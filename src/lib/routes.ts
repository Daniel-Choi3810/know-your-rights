import { useCallback } from "preact/hooks";

/**
 * Centralized route definitions to avoid magic strings throughout the app.
 */
export const ROUTES = {
  home: "/",
  rights: "/rights",
  situations: "/situations",
  situationDetail: (id: string) => `/situations/${id}`,
  resources: "/resources",
  about: "/about",
} as const;
