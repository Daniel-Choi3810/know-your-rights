import {
  Home as HomeIcon,
  Grid2X2 as Grid2X2Icon,
  BookOpen as BookOpenIcon,
  Settings as SettingsIcon,
  Shield as ShieldIcon,
} from "lucide-react";
import { useLocation } from "preact-iso";

// Stub navigate function
const navigate = (path: string) => {
  console.log(`Navigate to: ${path}`);
  // In a real app, use router.push(path)
};

export function BottomNav({
  activeTab,
}: {
  activeTab: "home" | "scenarios" | "quick-rights" | "resources" | "settings";
}) {
  const navItems = [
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
    {
      id: "settings",
      label: "Settings",
      icon: SettingsIcon,
      path: "/settings",
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-border bg-card shadow-lg safe-area-bottom">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => navigate(item.path)}
              className={`flex flex-col items-center justify-center flex-1 py-3 px-2 transition-colors ${
                isActive
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
              aria-label={item.label}
              aria-current={isActive ? "page" : undefined}
            >
              <Icon className="h-6 w-6" />
              <span className="text-xs mt-1 font-medium">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
