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
  "Am I free to go?": {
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
