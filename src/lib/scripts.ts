// src/lib/scripts.ts

export type CanonicalSituationId =
  | "door"
  | "public"
  | "work"
  | "vehicle"
  | "detained"
  | "help";

export const CONTEXT_TO_CANONICAL: Record<
  "home" | "public" | "work" | "vehicle" | "custody" | "witness",
  CanonicalSituationId
> = {
  home: "door",
  public: "public",
  work: "work",
  vehicle: "vehicle",
  custody: "detained",
  witness: "help",
};

export const SCRIPT_REGISTRY = {
  // Universal core
  "I do not consent to a search.": {
    esMeaning: "No doy mi consentimiento para que registren.",
  },
  "I want to speak to a lawyer.": {
    esMeaning: "Quiero hablar con un abogado.",
  },
  "I am exercising my right to remain silent.": {
    esMeaning: "Estoy ejerciendo mi derecho a guardar silencio.",
  },

  // Optional/alternate universal (use selectively)
  "I do not answer questions without my lawyer present.": {
    esMeaning: "No respondo preguntas sin mi abogado presente.",
  },

  // Context add-ons
  "Am I free to leave?": {
    esMeaning: "¿Soy libre de irme?",
  },
  "I want to see your warrant.": {
    esMeaning: "Quiero ver su orden judicial.",
  },
  "I am recording for everyone’s safety.": {
    esMeaning: "Estoy grabando por la seguridad de todos.",
  },
} as const;

export type ScriptPhrase = keyof typeof SCRIPT_REGISTRY;

export const UNIVERSAL_SCRIPTS = [
  "I do not consent to a search.",
  "I want to speak to a lawyer.",
  "I am exercising my right to remain silent.",
] as const satisfies readonly ScriptPhrase[];

export const SCRIPTS_BY_SITUATION_ID = {
  door: [...UNIVERSAL_SCRIPTS, "I want to see your warrant."],
  public: [...UNIVERSAL_SCRIPTS, "Am I free to leave?"],
  work: [...UNIVERSAL_SCRIPTS],
  vehicle: [...UNIVERSAL_SCRIPTS, "Am I free to leave?"],
  detained: [
    "I want to speak to a lawyer.",
    "I am exercising my right to remain silent.",
    "I do not answer questions without my lawyer present.",
  ],
  help: [...UNIVERSAL_SCRIPTS, "I am recording for everyone’s safety."],
} as const satisfies Record<CanonicalSituationId, readonly ScriptPhrase[]>;
