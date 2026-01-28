import { createContext } from "preact";
import { useContext } from "preact/hooks";
import type { ComponentChildren } from "preact";

interface AccessibilityContextValue {
  /** @deprecated Large text is now always enabled */
  largeTextMode: boolean;
  /** @deprecated No longer toggleable - large text is always enabled */
  toggleLargeTextMode: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(
  null
);

interface AccessibilityProviderProps {
  children: ComponentChildren;
}

// No-op function for backwards compatibility
const noop = () => {};

/**
 * Provides accessibility context to the app.
 * Large text mode is now always enabled by default.
 */
export function AccessibilityProvider({
  children,
}: AccessibilityProviderProps) {
  return (
    <AccessibilityContext.Provider
      value={{ largeTextMode: true, toggleLargeTextMode: noop }}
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
