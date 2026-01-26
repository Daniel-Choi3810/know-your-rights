import { createContext } from "preact";
import { useContext, useState, useCallback, useEffect } from "preact/hooks";
import type { ComponentChildren } from "preact";

const STORAGE_KEY = "kyr-large-text-mode";

interface AccessibilityContextValue {
  largeTextMode: boolean;
  toggleLargeTextMode: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(
  null
);

interface AccessibilityProviderProps {
  children: ComponentChildren;
}

/**
 * Reads initial large text mode preference from localStorage.
 * Returns false if not set or if localStorage is unavailable.
 */
function getInitialLargeTextMode(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return localStorage.getItem(STORAGE_KEY) === "true";
  } catch {
    return false;
  }
}

export function AccessibilityProvider({
  children,
}: AccessibilityProviderProps) {
  const [largeTextMode, setLargeTextMode] = useState(getInitialLargeTextMode);

  // Persist to localStorage when changed
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, String(largeTextMode));
    } catch {
      // localStorage unavailable, ignore
    }
  }, [largeTextMode]);

  const toggleLargeTextMode = useCallback(() => {
    setLargeTextMode((prev) => !prev);
  }, []);

  return (
    <AccessibilityContext.Provider
      value={{ largeTextMode, toggleLargeTextMode }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility(): AccessibilityContextValue {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error(
      "useAccessibility must be used within an AccessibilityProvider"
    );
  }
  return context;
}
