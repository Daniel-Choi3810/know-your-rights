// src/lib/scripts.ts

import type { SupportedLang } from "@/lib/content";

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

export const SCRIPT_REGISTRY: Record<
  string,
  { meanings: Partial<Record<SupportedLang, string>> }
> = {
  // -----------------------------------------
  // Universal core (used in multiple scenarios)
  // -----------------------------------------
  "I do not consent to a search.": {
    meanings: {
      es: "No doy mi consentimiento para que registren.",
      zh: "我不同意搜查。",
    },
  },
  "I do not consent to your entry.": {
    meanings: {
      es: "No doy mi consentimiento para que entren.",
      zh: "我不同意你们进入。",
    },
  },
  "I want to speak to a lawyer.": {
    meanings: {
      es: "Quiero hablar con un abogado.",
      zh: "我想和律师谈话。",
    },
  },
  "I am exercising my right to remain silent.": {
    meanings: {
      es: "Estoy ejerciendo mi derecho a guardar silencio.",
      zh: "我正在行使我的沉默权。",
    },
  },

  // Optional / alternate universal (use selectively)
  "I do not answer questions without my lawyer present.": {
    meanings: {
      es: "No respondo preguntas sin mi abogado presente.",
      zh: "没有律师在场我不回答问题。",
    },
  },

  // -----------------------------------------
  // Door / Home context
  // -----------------------------------------
  "Who are you, and why are you here?": {
    meanings: {
      es: "¿Quién es usted y por qué está aquí?",
      zh: "你是谁？你为什么在这里？",
    },
  },
  "Please show me a warrant signed by a judge.": {
    meanings: {
      es: "Por favor, muéstreme una orden firmada por un juez.",
      zh: "请出示法官签署的搜查令。",
    },
  },
  "Please show the warrant through the window, or slide it under the door so I can read it.":
    {
      meanings: {
        es: "Por favor, muestre la orden por la ventana o deslícela por debajo de la puerta para que pueda leerla.",
        zh: "请通过窗户出示搜查令，或从门缝下塞进来让我查看。",
      },
    },
  "I do not consent to signing any documents.": {
    meanings: {
      es: "No doy mi consentimiento para firmar ningún documento.",
      zh: "我不同意签署任何文件。",
    },
  },

  // -----------------------------------------
  // Public / Vehicle context
  // -----------------------------------------
  "Am I free to leave?": {
    meanings: {
      es: "¿Soy libre de irme?",
      zh: "我可以离开吗？",
    },
  },
  "Am I being detained?": {
    meanings: {
      es: "¿Estoy siendo arrestado o detenido?",
      zh: "我被拘留了吗？",
    },
  },
  "Can you show me your badge or identification?": {
    meanings: {
      es: "¿Puede mostrarme su placa o identificación?",
      zh: "你能出示你的徽章或身份证明吗？",
    },
  },
  "I will be reaching for my documents now. Please give me a moment.": {
    meanings: {
      es: "Ahora voy a buscar mis documentos. Por favor, deme un momento.",
      zh: "我现在要去拿我的证件。请稍等。",
    },
  },
  "Am I free to drive away?": {
    meanings: {
      es: "¿Puedo retirarme conduciendo?",
      zh: "我可以开车离开吗？",
    },
  },

  // -----------------------------------------
  // Vehicle-specific
  // -----------------------------------------
  "I am keeping my hands visible.": {
    meanings: {
      es: "Estoy manteniendo mis manos visibles.",
      zh: "我会让双手保持在可见的位置。",
    },
  },

  // -----------------------------------------
  // Witness / Helper context
  // -----------------------------------------
  "Are they being detained?": {
    meanings: {
      es: "¿Están siendo detenidos?",
      zh: "他们被拘留了吗？",
    },
  },
  "Remember, you have the right to remain silent and ask for a lawyer.": {
    meanings: {
      es: "Recuerde, tiene derecho a guardar silencio y pedir un abogado.",
      zh: "请记住，您有权保持沉默并要求律师。",
    },
  },

  // -----------------------------------------
  // Optional / situational add-ons
  // -----------------------------------------
  "I am recording for everyone's safety.": {
    meanings: {
      es: "Estoy grabando por la seguridad de todos.",
      zh: "为了大家的安全，我正在录像。",
    },
  },
};

export type ScriptPhrase = keyof typeof SCRIPT_REGISTRY;

/**
 * Look up the translated meaning for a script phrase.
 * Returns null for English (scripts are already in English) or if no translation exists.
 */
export function getScriptMeaning(
  script: string,
  lang: SupportedLang,
): string | null {
  if (lang === "en") return null;
  return SCRIPT_REGISTRY[script]?.meanings[lang] ?? null;
}
