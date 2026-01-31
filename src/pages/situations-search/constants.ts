import {
  AlertTriangle,
  Briefcase,
  Car,
  HandHelpingIcon,
  Home,
  Users,
} from "lucide-react";
import type { SituationContext } from "../situation-detail/types";

/** Icons for each situation context */
export const CONTEXT_ICONS: Record<SituationContext, typeof Home> = {
  home: Home,
  public: Users,
  work: Briefcase,
  vehicle: Car,
  custody: AlertTriangle,
  witness: HandHelpingIcon,
};
