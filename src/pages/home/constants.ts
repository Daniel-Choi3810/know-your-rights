import {
  DoorOpen as DoorOpenIcon,
  Users as UsersIcon,
  Briefcase as BriefcaseIcon,
  Car as CarIcon,
  HandHelping as HandHelpingIcon,
  AlertTriangle as AlertTriangleIcon,
} from "lucide-react";
import type { Situation } from "./components/SituationButton";

export const SITUATIONS: readonly Situation[] = [
  {
    id: "door",
    titleKey: "situation.door.title",
    hintKey: "situation.door.hint",
    icon: DoorOpenIcon,
  },
  {
    id: "public",
    titleKey: "situation.public.title",
    hintKey: "situation.public.hint",
    icon: UsersIcon,
  },
  {
    id: "work",
    titleKey: "situation.work.title",
    hintKey: "situation.work.hint",
    icon: BriefcaseIcon,
  },
  {
    id: "vehicle",
    titleKey: "situation.vehicle.title",
    hintKey: "situation.vehicle.hint",
    icon: CarIcon,
  },
  {
    id: "detained",
    titleKey: "situation.detained.title",
    hintKey: "situation.detained.hint",
    icon: AlertTriangleIcon,
  },
  {
    id: "help",
    titleKey: "situation.help.title",
    hintKey: "situation.help.hint",
    icon: HandHelpingIcon,
  },
] as const;
