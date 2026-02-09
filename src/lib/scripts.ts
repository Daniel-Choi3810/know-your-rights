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
      ko: "수색에 동의하지 않습니다.",
      vi: "Tôi không đồng ý cho khám xét.",
    },
  },
  "I do not consent to your entry.": {
    meanings: {
      es: "No doy mi consentimiento para que entren.",
      zh: "我不同意你们进入。",
      ko: "귀하의 진입에 동의하지 않습니다.",
      vi: "Tôi không đồng ý cho quý vị vào.",
    },
  },
  "I want to speak to a lawyer.": {
    meanings: {
      es: "Quiero hablar con un abogado.",
      zh: "我想和律师谈话。",
      ko: "변호사와 이야기하고 싶습니다.",
      vi: "Tôi muốn nói chuyện với luật sư.",
    },
  },
  "I am exercising my right to remain silent.": {
    meanings: {
      es: "Estoy ejerciendo mi derecho a guardar silencio.",
      zh: "我正在行使我的沉默权。",
      ko: "저는 묵비권을 행사하고 있습니다.",
      vi: "Tôi đang thực hiện quyền giữ im lặng của mình.",
    },
  },

  // Optional / alternate universal (use selectively)
  "I do not answer questions without my lawyer present.": {
    meanings: {
      es: "No respondo preguntas sin mi abogado presente.",
      zh: "没有律师在场我不回答问题。",
      ko: "변호사 없이는 질문에 답하지 않겠습니다.",
      vi: "Tôi không trả lời câu hỏi khi không có luật sư của tôi.",
    },
  },

  // -----------------------------------------
  // Door / Home context
  // -----------------------------------------
  "Who are you, and why are you here?": {
    meanings: {
      es: "¿Quién es usted y por qué está aquí?",
      zh: "你是谁？你为什么在这里？",
      ko: "누구시며, 왜 오셨습니까?",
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
        zh: "请通过窗户出示搜查令，或从门缝下塞进来让我查看。",
        ko: "창문으로 영장을 보여 주시거나 문 밑으로 밀어 넣어 주세요.",
        vi: "Vui lòng đưa lệnh qua cửa sổ, hoặc đẩy dưới cửa để tôi đọc.",
      },
    },
  "I do not consent to signing any documents.": {
    meanings: {
      es: "No doy mi consentimiento para firmar ningún documento.",
      zh: "我不同意签署任何文件。",
      ko: "어떤 서류에도 서명하는 것에 동의하지 않습니다.",
      vi: "Tôi không đồng ý ký bất kỳ tài liệu nào.",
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
      vi: "Tôi có được tự do rời đi không?",
    },
  },
  "Am I being detained?": {
    meanings: {
      es: "¿Estoy siendo arrestado o detenido?",
      zh: "我被拘留了吗？",
      ko: "저는 구금되고 있는 겁니까?",
      vi: "Tôi có đang bị tạm giữ không?",
    },
  },
  "Can you show me your badge or identification?": {
    meanings: {
      es: "¿Puede mostrarme su placa o identificación?",
      zh: "你能出示你的徽章或身份证明吗？",
      ko: "신분증이나 배지를 보여 주실 수 있습니까?",
      vi: "Quý vị có thể cho tôi xem huy hiệu hoặc giấy tờ tùy thân không?",
    },
  },
  "I will be reaching for my documents now. Please give me a moment.": {
    meanings: {
      es: "Ahora voy a buscar mis documentos. Por favor, deme un momento.",
      zh: "我现在要去拿我的证件。请稍等。",
      ko: "지금 서류를 꺼내겠습니다. 잠시만 기다려 주세요.",
      vi: "Tôi sẽ lấy giấy tờ bây giờ. Xin cho tôi một chút thời gian.",
    },
  },
  "Am I free to drive away?": {
    meanings: {
      es: "¿Puedo retirarme conduciendo?",
      zh: "我可以开车离开吗？",
      ko: "차를 몰고 떠나도 됩니까?",
      vi: "Tôi có được lái xe đi không?",
    },
  },

  // -----------------------------------------
  // Vehicle-specific
  // -----------------------------------------
  "I am keeping my hands visible.": {
    meanings: {
      es: "Estoy manteniendo mis manos visibles.",
      zh: "我会让双手保持在可见的位置。",
      ko: "손을 보이는 곳에 두고 있겠습니다.",
      vi: "Tôi đang giữ tay ở nơi có thể nhìn thấy.",
    },
  },

  // -----------------------------------------
  // Witness / Helper context
  // -----------------------------------------
  "Are they being detained?": {
    meanings: {
      es: "¿Están siendo detenidos?",
      zh: "他们被拘留了吗？",
      ko: "저 사람들이 구금되고 있는 겁니까?",
      vi: "Họ có đang bị tạm giữ không?",
    },
  },
  "Remember, you have the right to remain silent and ask for a lawyer.": {
    meanings: {
      es: "Recuerde, tiene derecho a guardar silencio y pedir un abogado.",
      zh: "请记住，您有权保持沉默并要求律师。",
      ko: "기억하세요, 묵비권을 행사하고 변호사를 요청할 권리가 있습니다.",
      vi: "Hãy nhớ, bạn có quyền giữ im lặng và yêu cầu luật sư.",
    },
  },

  // -----------------------------------------
  // Optional / situational add-ons
  // -----------------------------------------
  "I am recording for everyone's safety.": {
    meanings: {
      es: "Estoy grabando por la seguridad de todos.",
      zh: "为了大家的安全，我正在录像。",
      ko: "모든 사람의 안전을 위해 녹화하고 있습니다.",
      vi: "Tôi đang ghi hình vì sự an toàn của mọi người.",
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
