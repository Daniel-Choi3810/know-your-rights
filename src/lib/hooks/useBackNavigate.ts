import { useCallback } from "preact/hooks";
import { ROUTES } from "../routes";
import { useNavigate } from "./useNavigate";

type RouteValue = (typeof ROUTES)[keyof typeof ROUTES];
export function useBackNavigate(fallback: RouteValue = ROUTES.home) {
  const { go } = useNavigate();

  const handleBack = useCallback(() => {
    // Use history when available
    if (window.history.length > 1) {
      window.history.back();
      return;
    }

    // Fallback route (explicit, predictable)
    go(fallback as string, true);
  }, [go, fallback]);

  return handleBack;
}
