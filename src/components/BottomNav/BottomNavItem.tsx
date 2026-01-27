import type { NavItem } from "@/types/navigation";
import { cn } from "@/lib/utils";

export interface BottomNavItemProps {
  item: NavItem;
  isActive: boolean;
  onNavigate: (path: string) => void;
}

export function BottomNavItem({
  item,
  isActive,
  onNavigate,
}: BottomNavItemProps) {
  const Icon = item.icon;

  return (
    <button
      type="button"
      onClick={() => onNavigate(item.path)}
      aria-label={item.label}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "relative h-full w-full",
        "flex flex-col items-center justify-center",
        "px-2",
        // Targeted transition (colors only) with reduced motion support
        "transition-colors duration-150",
        "motion-reduce:transition-none",
        // Consistent focus ring pattern
        "focus-visible:outline-none focus-visible:ring-2",
        "focus-visible:ring-primary focus-visible:ring-offset-2",
        isActive
          ? "text-primary"
          : "text-muted-foreground hover:text-foreground hover:bg-muted/50 active:bg-muted"
      )}
    >
      {/* Filled pill background for active state (not color-only) */}
      {isActive && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-x-2 top-1 bottom-1 rounded-lg",
            "bg-primary/10",
            // Animate appearance, respect reduced motion
            "motion-safe:animate-in motion-safe:fade-in motion-safe:duration-200"
          )}
        />
      )}

      <Icon
        className="relative h-6 w-6"
        strokeWidth={isActive ? 2.5 : 2}
        aria-hidden="true"
      />
      <span
        className={cn(
          "relative mt-1 text-[11px] whitespace-nowrap",
          isActive ? "font-semibold" : "font-medium"
        )}
      >
        {item.label}
      </span>
    </button>
  );
}
