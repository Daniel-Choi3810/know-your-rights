import { useCallback } from "preact/hooks";
import { ROUTES } from "../routes";
import { useNavigate } from "./useNavigate";

export function useBackNavigate(fallback: string = ROUTES.home) {
  const { go } = useNavigate();

  const handleBack = useCallback(() => {
    // Use history when available
    if (window.history.length > 1) {
      window.history.back();
      return;
    }

    // Fallback route (explicit, predictable)
    go(fallback, true);
  }, [go, fallback]);

  return handleBack;
}
