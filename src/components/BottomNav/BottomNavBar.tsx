import {
  Home as HomeIcon,
  Search as SearchIcon,
  Shield as ShieldIcon,
  BookOpen as BookIcon,
  Info as InfoIcon,
} from "lucide-react";

import { BottomNavItem } from "./BottomNavItem";
import type { NavId, NavItem } from "@/types/navigation";
import { useNavigate } from "@/lib/hooks/useNavigate";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";

const NAV_ITEMS: readonly NavItem[] = [
  { id: "home", label: "Home", icon: HomeIcon, path: ROUTES.home },
  {
    id: "situations",
    label: "Search",
    icon: SearchIcon,
    path: ROUTES.situations,
  },
  {
    id: "quick-rights",
    label: "Rights",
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
    id: "about",
    label: "About",
    icon: InfoIcon,
    path: ROUTES.about,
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
      : currentPath.startsWith(item.path),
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
        // Stronger border + subtle shadow for better visibility
        "border-t border-border bg-background/98 backdrop-blur-sm",
        "shadow-[0_-2px_10px_rgba(0,0,0,0.08)]",
        // Consistent height with safe area padding
        "h-16 pb-[env(safe-area-inset-bottom)]",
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
