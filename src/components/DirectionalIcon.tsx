import { cn } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface DirectionalIconProps {
  icon: LucideIcon;
  className?: string;
}

/**
 * Renders an icon that mirrors horizontally in RTL layouts.
 * Use for directional icons (chevrons, arrows) that should flip with text direction.
 */
export function DirectionalIcon({ icon: Icon, className }: DirectionalIconProps) {
  return (
    <Icon
      className={cn("rtl:-scale-x-100", className)}
      aria-hidden="true"
    />
  );
}
