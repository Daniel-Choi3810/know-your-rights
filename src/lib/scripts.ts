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
  // ─────────────────────────────────────────
  // Universal core (used in multiple scenarios)
  // ─────────────────────────────────────────
  "I do not consent to a search.": {
    esMeaning: "No doy mi consentimiento para que registren.",
  },
  "I do not consent to your entry.": {
    esMeaning: "No doy mi consentimiento para que entren.",
  },
  "I want to speak to a lawyer.": {
    esMeaning: "Quiero hablar con un abogado.",
  },
  "I am exercising my right to remain silent.": {
    esMeaning: "Estoy ejerciendo mi derecho a guardar silencio.",
  },

  // Optional / alternate universal (use selectively)
  "I do not answer questions without my lawyer present.": {
    esMeaning: "No respondo preguntas sin mi abogado presente.",
  },

  // ─────────────────────────────────────────
  // Door / Home context
  // ─────────────────────────────────────────
  "Who are you, and why are you here?": {
    esMeaning: "¿Quién es usted y por qué está aquí?",
  },
  "Please show me a warrant signed by a judge.": {
    esMeaning: "Por favor, muéstreme una orden firmada por un juez.",
  },
  "Please show the warrant through the window, or slide it under the door so I can read it.":
    {
      esMeaning:
        "Por favor, muestre la orden por la ventana o deslícela por debajo de la puerta para que pueda leerla.",
    },
  "I do not consent to signing any documents.": {
    esMeaning: "No doy mi consentimiento para firmar ningún documento.",
  },

  // ─────────────────────────────────────────
  // Public / Vehicle context
  // ─────────────────────────────────────────
  "Am I free to leave?": {
    esMeaning: "¿Soy libre de irme?",
  },
  "Am I being arrested or detained?": {
    esMeaning: "¿Estoy siendo arrestado o detenido?",
  },
  "Can you show me your badge or identification?": {
    esMeaning: "¿Puede mostrarme su placa o identificación?",
  },

  // ─────────────────────────────────────────
  // Vehicle-specific
  // ─────────────────────────────────────────
  "I’m keeping my hands visible.": {
    esMeaning: "Estoy manteniendo mis manos visibles.",
  },

  // ─────────────────────────────────────────
  // Optional / situational add-ons
  // ─────────────────────────────────────────
  "I am recording for everyone’s safety.": {
    esMeaning: "Estoy grabando por la seguridad de todos.",
  },
} as const;

export type ScriptPhrase = keyof typeof SCRIPT_REGISTRY;
