import { AppHeader, TopSegmentedNav } from "@/components/TopNav";
import type { ComponentChildren } from "preact";

interface PageLayoutProps {
  children: ComponentChildren;
}

/**
 * PageLayout provides consistent page structure with persistent top navigation.
 *
 * Features:
 * - Persistent app header with title and trust badge
 * - Top segmented nav for primary tabs (Home, Situations, Rights)
 * - Proper padding with safe area support for iOS devices
 */
export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground font-sans">
      {/* Persistent top navigation */}
      <div className="sticky top-0 z-20 pt-[env(safe-area-inset-top)] bg-background">
        <AppHeader />
        <TopSegmentedNav />
      </div>

      {/* Content wrapper with bottom safe area padding */}
      <div className="flex-1 pb-[env(safe-area-inset-bottom)]">{children}</div>
    </div>
  );
}
