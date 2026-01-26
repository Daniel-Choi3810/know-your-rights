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
 * - End-of-content divider for clear visual separation from nav
 * - Safe area support for iOS devices
 */
export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex min-h-[100dvh] flex-col bg-background text-foreground font-sans">
      {/* Content wrapper with bottom padding for nav + safe area + breathing room */}
      <div className="flex-1 pb-[calc(4rem+env(safe-area-inset-bottom)+1rem)]">
        {children}
      </div>
      <BottomNavBar />
    </div>
  );
}
