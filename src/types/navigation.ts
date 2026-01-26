import type { LucideIcon } from "lucide-react";

export type NavId =
  | "home"
  | "scenarios"
  | "quick-rights"
  | "resources"
  | "settings";

export interface NavItem {
  id: NavId;
  label: string;
  icon: LucideIcon;
  path: string;
}
