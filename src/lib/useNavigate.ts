// src/lib/useNavigate.ts
import { useLocation } from "preact-iso";

export function useNavigate() {
  const { route, path } = useLocation();
  return {
    path,
    go: (to: string, replace = false) => route(to, replace),
  };
}
