export interface RightItem {
  title: string;
  description: string;
  amendments: readonly string[];
}

export const CORE_RIGHTS: readonly RightItem[] = [
  {
    title: "Right to remain silent",
    description:
      "You do not have to answer questions. You may stay silent or say you choose to remain silent.",
    amendments: ["5th", "14th"],
  },
  {
    title: "Right to refuse searches",
    description:
      "You can say no to searches of your person, home, phone, or vehicle unless police have legal authority.",
    amendments: ["4th", "14th"],
  },
  {
    title: "Right to an attorney",
    description:
      "You can ask for a lawyer at any time. Do not answer questions until a lawyer is present.",
    amendments: ["5th", "6th", "14th"],
  },
  {
    title: "Right to refuse consent",
    description:
      "You do not have to give consent to searches or questioning. Say this clearly and calmly.",
    amendments: ["4th", "5th"],
  },
  {
    title: "Right to know why you are detained",
    description:
      "You have the right to ask why you are being stopped, detained, or arrested.",
    amendments: ["6th", "14th"],
  },
  {
    title: "Right to leave if not detained",
    description:
      'You can ask, "Am I free to leave?" If yes, you may calmly leave.',
    amendments: ["4th", "14th"],
  },
] as const;

export const SEARCHES_AND_WARRANTS: readonly RightItem[] = [
  {
    title: "With a warrant",
    description:
      "Police may search if they have a valid warrant signed by a judge. You may ask to see it.",
    amendments: ["4th"],
  },
  {
    title: "Without a warrant",
    description:
      "Police generally need your consent or specific legal circumstances, such as an emergency.",
    amendments: ["4th", "14th"],
  },
  {
    title: "During traffic stops",
    description:
      "Police may search a vehicle with your consent, probable cause, or under specific legal exceptions.",
    amendments: ["4th", "14th"],
  },
  {
    title: "Your home",
    description:
      "Your home has the strongest protection. Police usually need a warrant or your consent to enter.",
    amendments: ["4th", "14th"],
  },
] as const;

export const REMINDERS: readonly string[] = [
  "Stay calm and speak clearly. Do not physically resist.",
  "Keep your hands visible and follow lawful instructions.",
  "Do not lie. Silence is your right.",
] as const;
