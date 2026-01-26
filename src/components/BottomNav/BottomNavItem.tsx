import type { NavItem } from "@/types/navigation";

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
      className={[
        "relative flex w-full flex-col items-center justify-center py-3 px-2",
        "transition-colors duration-150 motion-reduce:transition-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
        isActive
          ? "text-primary"
          : "text-muted-foreground hover:text-foreground hover:bg-muted/50 active:bg-muted",
      ].join(" ")}
    >
      {/* Active indicator */}
      {isActive && (
        <span
          aria-hidden
          className="absolute top-0 left-1/2 h-1 w-8 -translate-x-1/2 rounded-b-full bg-primary"
        />
      )}

      <Icon className="h-6 w-6" strokeWidth={isActive ? 2.5 : 2} />

      <span
        className={[
          "mt-1 text-[11px] whitespace-nowrap",
          isActive ? "font-semibold" : "font-medium",
        ].join(" ")}
      >
        {item.label}
      </span>
    </button>
  );
}
