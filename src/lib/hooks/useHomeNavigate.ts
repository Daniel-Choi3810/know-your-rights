import { useCallback } from "preact/hooks";
import { ROUTES } from "../routes";
import { useNavigate } from "./useNavigate";

export function useHomeNavigate() {
  const { go } = useNavigate();

  const handleHome = useCallback(() => {
    go(ROUTES.home, false);
  }, [go]);

  return handleHome;
}
