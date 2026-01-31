import { useNavigate } from "@/lib/hooks/useNavigate";
import { useT, type TranslationKey } from "@/lib/i18n";
import { ROUTES } from "@/lib/routes";
import { cn } from "@/lib/utils";
import {
  Home as HomeIcon,
  LucideIcon,
  Notebook,
  Shield as ShieldIcon,
} from "lucide-react";

interface NavTab {
  id: string;
  labelKey: TranslationKey;
  icon: LucideIcon;
  path: string;
}

const PRIMARY_TABS: readonly NavTab[] = [
  { id: "home", labelKey: "nav.home", icon: HomeIcon, path: ROUTES.home },
  {
    id: "search",
    labelKey: "nav.situations",
    icon: Notebook,
    path: ROUTES.situations,
  },
  {
    id: "rights",
    labelKey: "nav.rights",
    icon: ShieldIcon,
    path: ROUTES.rights,
  },
] as const;

/**
 * Determines the active tab based on current path.
 * Primary pages that match return the current path.
 * Secondary pages (Resources, About) show no active tab.
 */
function getActiveTabId(currentPath: string): string | null {
  if (currentPath === ROUTES.home) return "home";

  // Treat situation detail as part of Search
  if (
    currentPath === ROUTES.situations ||
    currentPath.startsWith(ROUTES.situations)
  ) {
    return "search";
  }

  // Rights section (adjust depending on your routes)
  if (currentPath === ROUTES.rights || currentPath.startsWith(ROUTES.rights)) {
    return "rights";
  }

  // Resources/About (and anything else) => no highlight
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
  const t = useT();
  const activeTabId = getActiveTabId(path);

  return (
    <nav
      role="tablist"
      aria-label={t("nav.primary")}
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
                  "flex items-center justify-center gap-x-0.5",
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
                <span>{t(tab.labelKey)}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
