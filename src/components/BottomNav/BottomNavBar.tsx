import {
  Home as HomeIcon,
  Grid2X2 as GridIcon,
  Shield as ShieldIcon,
  BookOpen as BookIcon,
  Settings as SettingsIcon,
} from "lucide-react";

import { BottomNavItem } from "./BottomNavItem";
import type { NavId, NavItem } from "@/types/navigation";
import { useNavigate } from "@/lib/useNavigate";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

const NAV_ITEMS: readonly NavItem[] = [
  { id: "home", label: "Home", icon: HomeIcon, path: ROUTES.home },
  {
    id: "scenarios",
    label: "Scenarios",
    icon: GridIcon,
    path: ROUTES.scenarios,
  },
  {
    id: "quick-rights",
    label: "Quick Rights",
    icon: ShieldIcon,
    path: ROUTES.quickRights,
  },
  {
    id: "resources",
    label: "Resources",
    icon: BookIcon,
    path: ROUTES.resources,
  },
  {
    id: "settings",
    label: "Settings",
    icon: SettingsIcon,
    path: ROUTES.settings,
  },
] as const;

/**
 * Determines the active tab based on current path.
 * Derives from NAV_ITEMS rather than maintaining separate logic.
 */
function getActiveTab(currentPath: string): NavId {
  const match = NAV_ITEMS.find((item) =>
    item.path === ROUTES.home
      ? currentPath === ROUTES.home
      : currentPath.startsWith(item.path)
  );
  return match?.id ?? "home";
}

export function BottomNavBar() {
  const { path, go } = useNavigate();
  const activeTab = getActiveTab(path);

  return (
    <nav
      aria-label="Primary navigation"
      className={cn(
        "fixed inset-x-0 bottom-0 z-50",
        // Softened border (50% opacity) reduces visual boxing
        "border-t border-border/50 bg-background shadow-lg",
        // Consistent height with safe area padding
        "h-16 pb-[env(safe-area-inset-bottom)]"
      )}
    >
      <ul className="flex h-full items-center justify-around" role="list">
        {NAV_ITEMS.map((item) => (
          <li key={item.id} className="flex-1 h-full">
            <BottomNavItem
              item={item}
              isActive={activeTab === item.id}
              onNavigate={go}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}
