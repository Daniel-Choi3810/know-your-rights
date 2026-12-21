// src/lib/scripts.ts
// Goals: calm, respectful, easy to read fast (older users), not legalese.

import type { SupportedLang } from "@/lib/content";
import type { SituationContext } from "@/pages/situation-detail/types";

export const CANONICAL_SITUATION_IDS = [
  "door",
  "public",
  "work",
  "vehicle",
  "detained",
  "help",
] as const;

export type CanonicalSituationId = (typeof CANONICAL_SITUATION_IDS)[number];

export function isCanonicalSituationId(
  value: string,
): value is CanonicalSituationId {
  return CANONICAL_SITUATION_IDS.some((id) => id === value);
}

export const CONTEXT_TO_CANONICAL: Record<
  SituationContext,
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
  // -----------------------------------------
  // Universal core (used in multiple scenarios)
  // -----------------------------------------
  "I do not consent to a search.": {
    meanings: {
      es: "No doy mi consentimiento para que registren.",
      zh: "我不同意搜查。",
      ko: "수색에 동의하지 않습니다.",
      vi: "Tôi không đồng ý cho khám xét.",
    },
  },
  "I do not consent to your entry.": {
    meanings: {
      es: "No doy mi consentimiento para que entren.",
      zh: "我不同意你们进入。",
      ko: "집 안으로 들어오는 것에 동의하지 않습니다.",
      vi: "Tôi không đồng ý cho quý vị vào nhà.",
    },
  },
  "I want to speak to a lawyer.": {
    meanings: {
      es: "Quiero hablar con un abogado.",
      zh: "我想和律师说话。",
      ko: "변호사와 이야기하고 싶습니다.",
      vi: "Tôi muốn nói chuyện với luật sư.",
    },
  },
  "I am exercising my right to remain silent.": {
    meanings: {
      es: "Estoy ejerciendo mi derecho a guardar silencio.",
      zh: "我在行使保持沉默的权利。",
      ko: "저는 묵비권을 행사하겠습니다.",
      vi: "Tôi đang thực hiện quyền giữ im lặng của tôi.",
    },
  },

  // Optional / alternate universal (use selectively)
  "I do not answer questions without my lawyer present.": {
    meanings: {
      es: "No respondo preguntas sin mi abogado presente.",
      zh: "没有律师在场，我不回答问题。",
      ko: "변호사 없이 질문에 답하지 않겠습니다.",
      vi: "Tôi không trả lời câu hỏi khi không có luật sư của tôi.",
    },
  },

  // -----------------------------------------
  // Door / Home context
  // -----------------------------------------
  "Who are you, and why are you here?": {
    meanings: {
      es: "¿Quién es usted y por qué está aquí?",
      zh: "你们是谁？为什么来这里？",
      ko: "누구시고, 왜 오셨습니까?",
      vi: "Quý vị là ai, và tại sao quý vị ở đây?",
    },
  },
  "Please show me a warrant signed by a judge.": {
    meanings: {
      es: "Por favor, muéstreme una orden firmada por un juez.",
      zh: "请出示法官签署的搜查令。",
      ko: "판사가 서명한 영장을 보여 주세요.",
      vi: "Vui lòng cho tôi xem lệnh có chữ ký của thẩm phán.",
    },
  },
  "Please show the warrant through the window, or slide it under the door so I can read it.":
    {
      meanings: {
        es: "Por favor, muestre la orden por la ventana o deslícela por debajo de la puerta para que pueda leerla.",
        zh: "请把搜查令从窗户给我看，或从门下塞进来让我阅读。",
        ko: "창문으로 영장을 보여 주시거나, 문 밑으로 넣어 제가 읽을 수 있게 해 주세요.",
        vi: "Vui lòng đưa lệnh qua cửa sổ, hoặc luồn dưới cửa để tôi đọc.",
      },
    },
  "I do not consent to signing any documents.": {
    meanings: {
      es: "No doy mi consentimiento para firmar ningún documento.",
      zh: "我不同意签署任何文件。",
      ko: "저는 어떤 서류에도 서명하지 않겠습니다.",
      vi: "Tôi không đồng ý ký bất kỳ giấy tờ nào.",
    },
  },

  // -----------------------------------------
  // Public / Vehicle context
  // -----------------------------------------
  "Am I free to leave?": {
    meanings: {
      es: "¿Soy libre de irme?",
      zh: "我可以离开吗？",
      ko: "저는 떠나도 됩니까?",
      vi: "Tôi có được rời đi không?",
    },
  },
  "Am I being detained?": {
    meanings: {
      es: "¿Estoy siendo arrestado o detenido?",
      zh: "我现在被拘留了吗？",
      ko: "저는 지금 구금된 건가요?",
      vi: "Tôi có đang bị tạm giữ không?",
    },
  },
  "Can you show me your badge or ID?": {
    meanings: {
      es: "¿Puede mostrarme su placa o identificación?",
      zh: "你能出示警徽或身份证明吗？",
      ko: "배지나 신분증을 보여 주실 수 있습니까?",
      vi: "Quý vị có thể cho tôi xem huy hiệu hoặc giấy tờ không?",
    },
  },
  "I will be reaching for my documents now. Please give me a moment.": {
    meanings: {
      es: "Ahora voy a buscar mis documentos. Por favor, deme un momento.",
      zh: "我现在去拿证件，请稍等一下。",
      ko: "지금 서류를 꺼내겠습니다. 잠시만 기다려 주세요.",
      vi: "Tôi sẽ lấy giấy tờ bây giờ. Xin cho tôi một chút thời gian.",
    },
  },
  "Am I free to drive away?": {
    meanings: {
      es: "¿Puedo retirarme conduciendo?",
      zh: "我可以开车离开吗？",
      ko: "차를 몰고 가도 됩니까?",
      vi: "Tôi có được lái xe đi không?",
    },
  },

  // -----------------------------------------
  // Vehicle-specific
  // -----------------------------------------
  "I am keeping my hands visible.": {
    meanings: {
      es: "Estoy manteniendo mis manos visibles.",
      zh: "我会把双手放在你能看到的地方。",
      ko: "손을 보이는 곳에 두고 있겠습니다.",
      vi: "Tôi đang để tay ở nơi có thể nhìn thấy.",
    },
  },

  // -----------------------------------------
  // Witness / Helper context
  // -----------------------------------------
  "Are they being detained?": {
    meanings: {
      es: "¿Están siendo detenidos?",
      zh: "他们被拘留了吗？",
      ko: "저분이 구금된 건가요?",
      vi: "Họ có đang bị tạm giữ không?",
    },
  },
  "Remember, you have the right to remain silent and ask for a lawyer.": {
    meanings: {
      es: "Recuerde, tiene derecho a guardar silencio y pedir un abogado.",
      zh: "请记住：你有保持沉默的权利，也可以要求律师。",
      ko: "기억하세요. 묵비권을 행사하고 변호사를 요청할 권리가 있습니다.",
      vi: "Hãy nhớ: bạn có quyền giữ im lặng và yêu cầu luật sư.",
    },
  },

  // -----------------------------------------
  // Optional / situational add-ons
  // -----------------------------------------
  "I am recording for everyone's safety.": {
    meanings: {
      es: "Estoy grabando por la seguridad de todos.",
      zh: "为了大家的安全，我在录像。",
      ko: "모두의 안전을 위해 녹화하고 있습니다.",
      vi: "Tôi đang ghi hình vì sự an toàn của mọi người.",
    },
  },
} satisfies Record<
  string,
  { meanings: Partial<Record<SupportedLang, string>> }
>;

export type ScriptPhrase = keyof typeof SCRIPT_REGISTRY;

export function isScriptPhrase(value: string): value is ScriptPhrase {
  return Object.prototype.hasOwnProperty.call(SCRIPT_REGISTRY, value);
}

/** Maps script text → MP3 filename slug in public/audio/en/. */
const SCRIPT_AUDIO_SLUGS: Record<ScriptPhrase, string> = {
  "I do not consent to a search.": "i-do-not-consent-to-a-search",
  "I do not consent to your entry.": "i-do-not-consent-to-your-entry",
  "I want to speak to a lawyer.": "i-want-to-speak-to-a-lawyer",
  "I am exercising my right to remain silent.":
    "i-am-exercising-my-right-to-remain-silent",
  "I do not answer questions without my lawyer present.":
    "i-do-not-answer-questions-without-my-lawyer-present",
  "Who are you, and why are you here?": "who-are-you-and-why-are-you-here",
  "Please show me a warrant signed by a judge.":
    "please-show-me-a-warrant-signed-by-a-judge",
  "Please show the warrant through the window, or slide it under the door so I can read it.":
    "please-show-the-warrant",
  "I do not consent to signing any documents.":
    "i-do-not-consent-to-signing-any-documents",
  "Am I free to leave?": "am-i-free-to-leave",
  "Am I being detained?": "am-i-being-detained",
  "Can you show me your badge or ID?": "can-you-show-me-your-badge-or-id",
  "I will be reaching for my documents now. Please give me a moment.":
    "i-will-be-reaching-for-my-documents-now",
  "Am I free to drive away?": "am-i-free-to-drive-away",
  "I am keeping my hands visible.": "i-am-keeping-my-hands-visible",
  "Are they being detained?": "are-they-being-detained",
  "Remember, you have the right to remain silent and ask for a lawyer.":
    "remember-you-have-the-right-to",
  "I am recording for everyone's safety.":
    "i-am-recording-for-everyones-safety",
};

/**
 * Returns the audio file path for a script phrase, or null if no audio exists.
 */
export function getScriptAudioSrc(script: string): string | null {
  if (!isScriptPhrase(script)) return null;
  const slug = SCRIPT_AUDIO_SLUGS[script];
  return slug ? `/audio/en/${slug}.mp3` : null;
}

/**
 * Look up the translated meaning for a script phrase.
 * Returns null for English (scripts are already in English) or if no translation exists.
 */
export function getScriptMeaning(
  script: string,
  lang: SupportedLang,
): string | null {
  if (lang === "en") return null;
  if (!isScriptPhrase(script)) return null;
  return SCRIPT_REGISTRY[script].meanings[lang] ?? null;
}
