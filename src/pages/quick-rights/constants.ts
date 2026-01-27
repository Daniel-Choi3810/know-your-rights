export interface RightItem {
  title: string;
  description: string;
}

export const CORE_RIGHTS: readonly RightItem[] = [
  {
    title: "Right to remain silent",
    description:
      "You have the right to not answer questions. Do not lie; simply stay silent.",
  },
  {
    title: "Right to refuse searches",
    description:
      "You can say no to searches of your person, home, or vehicle without a warrant.",
  },
  {
    title: "Right to an attorney",
    description:
      "You can request a lawyer at any time. Do not answer questions until one is present.",
  },
  {
    title: "Right to refuse consent",
    description:
      'Never consent to anything. Say "I do not consent to searches" clearly and calmly.',
  },
  {
    title: "Right to know charges",
    description:
      "You have the right to know why you are being detained or arrested.",
  },
  {
    title: "Right to refuse contact",
    description:
      "You can ask not to be questioned without your lawyer present.",
  },
] as const;

export const SEARCHES_AND_WARRANTS: readonly RightItem[] = [
  {
    title: "With a warrant",
    description:
      "Police can search if they have a signed warrant from a judge.",
  },
  {
    title: "Without a warrant",
    description:
      "Police need your consent or special circumstances (emergency, plain view).",
  },
  {
    title: "During traffic stops",
    description:
      "Police can only search your vehicle if they have your consent or probable cause.",
  },
  {
    title: "Your home",
    description:
      "Your home has the highest protection—police almost always need a warrant.",
  },
] as const;

export const REMINDERS: readonly string[] = [
  "Stay calm and speak clearly. Do not physically resist.",
  "Keep your hands visible at all times.",
  "Never lie to police; use silence instead.",
] as const;
