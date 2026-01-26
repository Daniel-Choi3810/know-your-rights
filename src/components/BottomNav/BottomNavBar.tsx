import {
  Home as HomeIcon,
  Grid2X2 as Grid2X2Icon,
  BookOpen as BookOpenIcon,
  Settings as SettingsIcon,
  Shield as ShieldIcon,
} from "lucide-react";
import { useLocation } from "preact-iso";

import { BottomNavItem } from "./BottomNavItem";
import type { NavId, NavItem } from "@/types/navigation";

const NAV_ITEMS: readonly NavItem[] = [
  { id: "home", label: "Home", icon: HomeIcon, path: "/" },
  {
    id: "scenarios",
    label: "Scenarios",
    icon: Grid2X2Icon,
    path: "/scenarios",
  },
  {
    id: "quick-rights",
    label: "Quick Rights",
    icon: ShieldIcon,
    path: "/quick-rights",
  },
  {
    id: "resources",
    label: "Resources",
    icon: BookOpenIcon,
    path: "/resources",
  },
  { id: "settings", label: "Settings", icon: SettingsIcon, path: "/settings" },
] as const;

function getActiveTab(path: string): NavId {
  if (path === "/") return "home";
  if (path.startsWith("/scenarios")) return "scenarios";
  if (path.startsWith("/quick-rights")) return "quick-rights";
  if (path.startsWith("/resources")) return "resources";
  if (path.startsWith("/settings")) return "settings";
  return "home";
}

export function BottomNavBar() {
  const { path, route } = useLocation();
  const activeTab = getActiveTab(path);

  const handleNavigate = (to: string) => {
    if (to !== path) {
      route(to);
    }
  };

  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card shadow-lg safe-area-bottom"
    >
      <ul className="flex items-center justify-around">
        {NAV_ITEMS.map((item) => (
          <li key={item.id} className="flex-1">
            <BottomNavItem
              item={item}
              isActive={activeTab === item.id}
              onNavigate={handleNavigate}
            />
          </li>
        ))}
      </ul>
    </nav>
  );
}
