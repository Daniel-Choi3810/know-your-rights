import {
  Home as HomeIcon,
  LucideIcon,
  Search as SearchIcon,
  Shield as ShieldIcon,
} from "lucide-react";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import type { ComponentType } from "preact";

interface NavTab {
  id: string;
  label: string;
  icon: LucideIcon;
  path: string;
}

const PRIMARY_TABS: readonly NavTab[] = [
  { id: "home", label: "Home", icon: HomeIcon, path: ROUTES.home },
  { id: "search", label: "Search", icon: SearchIcon, path: ROUTES.search },
  { id: "rights", label: "Rights", icon: ShieldIcon, path: ROUTES.rights },
] as const;

/**
 * Determines the active tab based on current path.
 * Returns null for secondary pages (Resources, About) so no tab is highlighted.
 */
function getActiveTabId(currentPath: string): string | null {
  // Check primary tabs
  for (const tab of PRIMARY_TABS) {
    if (tab.path === ROUTES.home) {
      if (currentPath === ROUTES.home) return tab.id;
    } else if (currentPath.startsWith(tab.path)) {
      return tab.id;
    }
  }
  // Secondary pages (resources, about, etc.) - no active tab
  return null;
}

/**
 * Top segmented navigation control.
 * Shows 3 primary tabs: Home, Search, Rights.
 * Active tab has filled blue pill with white text.
 * Secondary pages (Resources, About) show no active selection.
 */
export function TopSegmentedNav() {
  const { path, go } = useNavigate();
  const activeTabId = getActiveTabId(path);

  return (
    <nav
      role="tablist"
      aria-label="Primary navigation"
      className="border border-border bg-card/95 backdrop-blur supports-backdrop-filter:bg-card/60"
    >
      <div className="mx-auto max-w-4xl px-2">
        <div className="flex gap-2 py-2">
          {PRIMARY_TABS.map((tab) => {
            const isActive = activeTabId === tab.id;
            const Icon = tab.icon;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => go(tab.path)}
                className={cn(
                  "flex-1 min-h-11 px-4 py-2 rounded-full",
                  "flex items-center justify-center gap-2",
                  "font-medium text-sm",
                  "select-none touch-manipulation",
                  // smoother: only animate what matters
                  "motion-reduce:transition-none",
                  "transition-[background-color,color,box-shadow] duration-300 ease-out",
                  // ring only for keyboard focus, not active state
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50",
                )}
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
