import type { ComponentChildren } from "preact";
import { BottomNavBar } from "@/components/BottomNav/BottomNavBar";

interface PageLayoutProps {
  children: ComponentChildren;
}

/**
 * PageLayout provides consistent page structure with fixed bottom navigation.
 * It ensures content never overlaps with the bottom nav by using flexbox layout.
 */
export function PageLayout({ children }: PageLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground font-sans">
      <div className="flex-1 flex flex-col pb-[calc(4rem+env(safe-area-inset-bottom))]">
        {children}
      </div>
      <BottomNavBar />
    </div>
  );
}
