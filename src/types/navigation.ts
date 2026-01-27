import type { LucideIcon } from "lucide-react";

export type NavId =
  | "home"
  | "situations"
  | "quick-rights"
  | "resources"
  | "about";

export interface NavItem {
  id: NavId;
  label: string;
  icon: LucideIcon;
  path: string;
}
