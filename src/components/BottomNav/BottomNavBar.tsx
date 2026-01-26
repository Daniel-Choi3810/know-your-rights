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

const NAV_ITEMS: readonly NavItem[] = [
  { id: "home", label: "Home", icon: HomeIcon, path: "/" },
  { id: "scenarios", label: "Scenarios", icon: GridIcon, path: "/scenarios" },
  {
    id: "quick-rights",
    label: "Quick Rights",
    icon: ShieldIcon,
    path: "/quick-rights",
  },
  { id: "resources", label: "Resources", icon: BookIcon, path: "/resources" },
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
  const { path, go } = useNavigate();
  const activeTab = getActiveTab(path);

  return (
    <nav
      aria-label="Primary"
      className={[
        "fixed inset-x-0 bottom-0 z-50",
        "border-t border-border bg-white shadow-lg",
        "h-16 pb-[env(safe-area-inset-bottom)]",
      ].join(" ")}
    >
      <ul className="flex h-full items-center justify-around">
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
