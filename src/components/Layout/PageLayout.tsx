import type { ComponentChildren } from "preact";
import { BottomNavBar } from "@/components/BottomNav/BottomNavBar";

interface PageLayoutProps {
  children: ComponentChildren;
}

/**
 * PageLayout provides consistent page structure with fixed bottom navigation.
 *
 * Features:
 * - Proper padding to prevent content overlap with fixed nav
 * - End-of-content gradient fade for visual separation from nav
 * - Safe area support for iOS devices
 */
export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground font-sans">
      {/* Content wrapper with bottom padding: nav height (4rem) + safe area + breathing room (1rem) */}
      <div className="relative flex-1 flex flex-col pb-[calc(4rem+env(safe-area-inset-bottom)+1rem)]">
        {children}

        {/* End-of-content gradient fade - provides visual separation from nav */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 bottom-16 h-8 bg-linear-to-t from-background/80 to-transparent"
          style={{ bottom: "calc(4rem + env(safe-area-inset-bottom))" }}
        />
      </div>
      <BottomNavBar />
    </div>
  );
}
