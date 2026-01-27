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
    title: "Someone at the door",
    hint: "Know your rights",
    icon: DoorOpenIcon,
  },
  {
    id: "public",
    title: "Stopped in public",
    hint: "What to do",
    icon: UsersIcon,
  },
  {
    id: "work",
    title: "At work",
    hint: "Your workplace rights",
    icon: BriefcaseIcon,
  },
  {
    id: "vehicle",
    title: "In a vehicle",
    hint: "Traffic stops & more",
    icon: CarIcon,
  },
  {
    id: "detained",
    title: "Detained / custody",
    hint: "Your rights matter",
    icon: AlertTriangleIcon,
  },
  {
    id: "help",
    title: "Helping someone else",
    hint: "Be a good witness",
    icon: HandHelpingIcon,
  },
] as const;
