import type { SupportedLang } from "@/lib/content";

const en = {
  // Navigation
  "nav.home": "Home",
  "nav.search": "Search",
  "nav.rights": "Rights",
  "nav.resources": "Resources",
  "nav.about": "About",
  "nav.situations": "Situations",
  "nav.primary": "Primary navigation",
  "nav.back": "Back",

  // Header
  "header.title": "Know Your Rights",
  "header.tagline": "Private and Offline",
  "header.finishSetup": "\u21bb Finish setup",
  "header.finishSetupAria": "Finish offline setup by reloading the page",
  "header.offline.ready": "Offline ready",
  "header.offline.reload": "Reload to finish",
  "header.offline.limited": "Offline (limited)",
  "header.offline.loading": "Offline loading",

  // Home
  "home.rightsCard.title": "Here Are Your Rights",
  "home.rightsCard.boldText": "See more information",
  "home.rightsCard.rest": "for your rights in the USA.",
  "home.heading": "What\u2019s happening right now?",
  "home.subheading": "Choose a situation below",
  "home.viewAll": "See all situations \u2192",

  // Situation titles + hints
  "situation.door.title": "Someone is at my door",
  "situation.door.hint": "Know your rights",
  "situation.public.title": "Someone stopped me in public",
  "situation.public.hint": "What to do",
  "situation.work.title": "Someone stopped me at work",
  "situation.work.hint": "Your workplace rights",
  "situation.vehicle.title": "Someone stopped me in my car ",
  "situation.vehicle.hint": "Traffic stops & more",
  "situation.detained.title": "Someone detained me",
  "situation.detained.hint": "Your rights matter",
  "situation.help.title": "Helping someone else",
  "situation.help.hint": "Be a good witness",

  // Situation detail
  "detail.header": "What to do now",
  "detail.checklistHint": "Do these in order. Tap to check off.",
  "detail.scriptsHeading": "Exact words to say",
  "detail.copiedToClipboard": "Copied to clipboard",
  "detail.conditionalsHeading": "If this happens\u2026",
  "detail.rightsReference": "Reference",
  "detail.knowYourRights": "Know your rights",
  "detail.moreResources": "More Resources",
  "detail.immediateRights": "Immediate Rights",
  "detail.showScript": "Show exact words",
  "detail.hideScript": "Hide exact words",
  "detail.say": "Say:",
  "detail.then": "Then:",
  "detail.navigateDetained": "Detained or in custody",

  // Search
  "search.heading": "What\u2019s happening right now?",
  "search.moreOptions": "More options to the right \u2192",
  "search.showingResults": "Showing",
  "search.result": "result",
  "search.results": "results",
  "search.noMatches": "No matches",
  "search.noMatchesHint": "Try another situation or use Find by word.",
  "search.searchHere": "Search here (optional)",
  "search.placeholder": "Type what\u2019s happening",
  "search.searchHereSimple": "Search here...",
  "search.reset": "Reset",
  "search.clearSearch": "Clear search",
  "search.clear": "Clear",
  "search.filterBy": "Filter by situation",
  "search.resetFilters": "Reset filters",
  "search.chooseText": "Or choose a situation below",

  // Context labels
  "context.home": "At home",
  "context.public": "In public",
  "context.vehicle": "In a vehicle",
  "context.work": "At work",
  "context.custody": "Detained/custody",
  "context.witness": "Helping someone else",

  // Filter pills
  "filter.home": "Home",
  "filter.public": "Public",
  "filter.work": "Work",
  "filter.vehicle": "Car",
  "filter.custody": "Arrest",
  "filter.witness": "Helping",

  // Rights page
  "rights.title": "Immediate Rights",
  "rights.subtitle": "These rights apply in many U.S. situations.",
  "rights.searchesWarrants": "Searches & Warrants",
  "rights.rememberThis": "Remember This",
  "rights.moreHelp": "More help",
  "rights.amendment": "Amendment",
  "rights.amendments": "Amendments",

  // Resources
  "resources.title": "Resources",
  "resources.intro.title": "Help & trusted information",
  "resources.intro.body":
    "These resources connect you to help and information outside this app.",
  "resources.offlineNotice": "Some links may not open while offline.",
  "resources.callNow": "Call now",
  "resources.website": "Website",
  "resources.disclaimer":
    "Not legal advice. Resources are provided for informational purposes.",

  // About
  "about.title": "About",
  "about.tagline": "Offline, private, educational.",
  "about.sourcesTitle": "Sources & updates",
  "about.lastReviewed": "Last reviewed",
  "about.reviewedDate": "January 2026",
  "about.sourcedFrom": "Informed by",
  "about.feedbackTitle": "Feedback",
  "about.feedbackBody":
    "Have suggestions or found an error? Send us feedback (links may not work offline).",
  "about.emailUs": "Email us",
  "about.emergencyNotice":
    "If you are in immediate danger, call emergency services (911 in the US) immediately.",

  "about.info.whatThisIs.title": "What this app is",
  "about.info.whatThisIs.item1":
    "Plain-language Know Your Rights information for interactions with law enforcement across common situations.",
  "about.info.whatThisIs.item2":
    "Clear, structured information and example phrases people may choose to use in high-stress moments.",
  "about.info.whatThisIs.item3":
    "Works completely offline—no data is collected or stored on our servers.",

  "about.info.whatThisIsNot.title": "What this app is not",
  "about.info.whatThisIsNot.item1":
    "Not legal advice, and not a substitute for an attorney.",
  "about.info.whatThisIsNot.item2":
    "Laws and procedures vary by jurisdiction and individual circumstances.",
  "about.info.whatThisIsNot.item3":
    "This information is educational in nature and may not apply in every situation.",

  "about.info.privacy.title": "Privacy",
  "about.info.privacy.item1":
    "No tracking, analytics, or third-party services.",
  "about.info.privacy.item2":
    "No accounts, logins, or personal information collection.",
  "about.info.privacy.item3":
    "Only accessibility settings (such as language) are stored locally on your device.",

  // Resource section titles & helpers
  "resources.section.helpNow.title": "Get Help Now",
  "resources.section.helpNow.helper":
    "Nationwide organizations that can guide you to help.",
  "resources.section.legalOrgs.title":
    "Find Immigration Legal Help (By Location)",
  "resources.section.legalOrgs.helper":
    "Trusted directories to find qualified legal help where you live.",
  "resources.section.prep.title": "Prepare & Learn Your Rights",
  "resources.section.prep.helper":
    "Educational resources to understand and prepare for your rights.",

  // 404
  "notFound.title": "We can\u2019t find that page",
  "notFound.description": "The link may be outdated or incomplete.",
  "notFound.goHome": "Go to Home",
  "notFound.searchSituations": "Search situations",

  // Language
  "lang.label": "Language",

  // Footer
  "footer.educational": "Educational information only.",
  "footer.notLegalAdvice": "Not legal advice.",
  "footer.lawsVary": "Laws vary by location.",
} as const;

const es: Record<keyof typeof en, string> = {
  "nav.home": "Inicio",
  "nav.search": "Buscar",
  "nav.rights": "Derechos",
  "nav.resources": "Recursos",
  "nav.about": "Info",
  "nav.situations": "Situaciones",
  "nav.primary": "Navegaci\u00f3n principal",
  "nav.back": "Atr\u00E1s",

  "header.title": "Conoce Tus Derechos",
  "header.tagline": "Privado y sin conexi\u00f3n",
  "header.finishSetup": "\u21bb Completar",
  "header.finishSetupAria":
    "Completar configuraci\u00f3n sin conexi\u00f3n recargando la p\u00e1gina",
  "header.offline.ready": "Listo sin internet",
  "header.offline.reload": "Recargue para terminar",
  "header.offline.limited": "Sin internet (limitado)",
  "header.offline.loading": "Cargando sin internet",

  "home.rightsCard.title": "Conoce Tus Derechos",
  "home.rightsCard.boldText": "Ver m\u00e1s informaci\u00f3n",
  "home.rightsCard.rest": "sobre tus derechos en EE.UU.",
  "home.heading": "\u00bfQu\u00e9 est\u00e1 pasando ahora?",
  "home.subheading": "Elige una situaci\u00f3n abajo",
  "home.viewAll": "Ver todas las situaciones \u2192",

  "situation.door.title": "Hay alguien en mi puerta",
  "situation.door.hint": "Conoce tus derechos",
  "situation.public.title": "Alguien me detuvo en la calle",
  "situation.public.hint": "Qu\u00e9 hacer",
  "situation.work.title": "Alguien me detuvo en el trabajo",
  "situation.work.hint": "Tus derechos laborales",
  "situation.vehicle.title": "Alguien me detuvo en mi vehículo",
  "situation.vehicle.hint": "Paradas de tr\u00e1fico y m\u00e1s",
  "situation.detained.title": "Alguien me detuvo",
  "situation.detained.hint": "Tus derechos importan",
  "situation.help.title": "Estoy intentando ayudar a otra persona",
  "situation.help.hint": "S\u00e9 un buen testigo",

  "detail.header": "Qu\u00e9 hacer ahora",
  "detail.checklistHint": "Haz estos en orden. Toca para marcar.",
  "detail.scriptsHeading": "Palabras exactas para decir",
  "detail.copiedToClipboard": "Copiado al portapapeles",
  "detail.conditionalsHeading": "Si esto pasa\u2026",
  "detail.rightsReference": "Referencia",
  "detail.knowYourRights": "Conoce tus derechos",
  "detail.moreResources": "M\u00e1s Recursos",
  "detail.immediateRights": "Resumen de derechos",
  "detail.showScript": "Mostrar palabras exactas",
  "detail.hideScript": "Ocultar palabras exactas",
  "detail.say": "Di:",
  "detail.then": "Entonces:",
  "detail.navigateDetained": "Detenido o bajo custodia",

  "search.heading": "\u00bfQu\u00e9 est\u00e1 pasando ahora?",
  "search.moreOptions": "M\u00e1s opciones a la derecha \u2192",
  "search.showingResults": "Mostrando",
  "search.result": "resultado",
  "search.results": "resultados",
  "search.noMatches": "Sin resultados",
  "search.noMatchesHint": "Prueba otra situaci\u00f3n o busca por palabra.",
  "search.searchHere": "Buscar aqu\u00ed (opcional)",
  "search.placeholder": "Escribe lo que est\u00e1 pasando",
  "search.searchHereSimple": "Buscar aqu\u00ed...",
  "search.reset": "Restablecer",
  "search.clearSearch": "Borrar b\u00fasqueda",
  "search.clear": "Borrar",
  "search.filterBy": "Filtrar por situaci\u00f3n",
  "search.resetFilters": "Restablecer filtros",
  "search.chooseText": "O elija una situación abajo",

  "context.home": "En casa",
  "context.public": "En p\u00fablico",
  "context.vehicle": "En un veh\u00edculo",
  "context.work": "En el trabajo",
  "context.custody": "Detenido/custodia",
  "context.witness": "Ayudando a alguien",

  "filter.home": "Casa",
  "filter.public": "Público",
  "filter.work": "Trabajo",
  "filter.vehicle": "Auto",
  "filter.custody": "Arresto",
  "filter.witness": "Ayudando",

  "rights.title": "Derechos inmediatos",
  "rights.subtitle": "Estos derechos aplican en muchas situaciones en EE.UU.",
  "rights.searchesWarrants": "Registros y \u00f3rdenes judiciales",
  "rights.rememberThis": "Recuerda esto",
  "rights.moreHelp": "M\u00e1s ayuda",
  "rights.amendment": "Enmienda",
  "rights.amendments": "Enmiendas",

  "resources.title": "Recursos",
  "resources.intro.title": "Ayuda e informaci\u00f3n confiable",
  "resources.intro.body":
    "Estos recursos te conectan con ayuda e informaci\u00f3n fuera de esta app.",
  "resources.offlineNotice":
    "Algunos enlaces pueden no abrir sin conexi\u00f3n.",
  "resources.callNow": "Llamar ahora",
  "resources.website": "Sitio web",
  "resources.disclaimer":
    "No es consejo legal. Los recursos se proporcionan con fines informativos.",

  "about.title": "Acerca de",
  "about.tagline": "Sin conexión, privada, educativa.",
  "about.sourcesTitle": "Fuentes y actualizaciones",
  "about.lastReviewed": "Última revisión",
  "about.reviewedDate": "Enero de 2026",
  "about.sourcedFrom": "Basado en",
  "about.feedbackTitle": "Comentarios",
  "about.feedbackBody":
    "¿Tiene sugerencias o encontró un error? Envíenos sus comentarios (los enlaces pueden no funcionar sin conexión).",
  "about.emailUs": "Escríbanos",
  "about.emergencyNotice":
    "Si se encuentra en peligro inmediato, llame a los servicios de emergencia (911 en Estados Unidos) de inmediato.",

  "about.info.whatThisIs.title": "Qué es esta aplicación",
  "about.info.whatThisIs.item1":
    "Información sobre sus derechos, en lenguaje claro, para interacciones con las fuerzas del orden en situaciones comunes.",
  "about.info.whatThisIs.item2":
    "Información estructurada y frases de ejemplo que las personas pueden elegir usar en momentos de mucho estrés.",
  "about.info.whatThisIs.item3":
    "Funciona completamente sin conexión—no se recopilan ni almacenan datos en nuestros servidores.",

  "about.info.whatThisIsNot.title": "Qué no es esta aplicación",
  "about.info.whatThisIsNot.item1":
    "No es asesoramiento legal ni sustituye a un abogado.",
  "about.info.whatThisIsNot.item2":
    "Las leyes y los procedimientos varían según la jurisdicción y las circunstancias individuales.",
  "about.info.whatThisIsNot.item3":
    "Esta información es de carácter educativo y puede no aplicarse a todas las situaciones.",

  "about.info.privacy.title": "Privacidad",
  "about.info.privacy.item1": "Sin rastreo, análisis ni servicios de terceros.",
  "about.info.privacy.item2":
    "Sin cuentas, inicios de sesión ni recopilación de información personal.",
  "about.info.privacy.item3":
    "Solo se guardan localmente en su dispositivo las configuraciones de accesibilidad (como el idioma).",

  "resources.section.helpNow.title": "Obt\u00e9n ayuda ahora",
  "resources.section.helpNow.helper":
    "Organizaciones nacionales que pueden ofrecer información general o ayudarte a encontrar apoyo legal.",
  "resources.section.legalOrgs.title": "Encuentra ayuda legal de inmigración",
  "resources.section.legalOrgs.helper":
    "Directorios confiables para buscar abogados y organizaciones legales en tu área.",
  "resources.section.prep.title": "Prepárate y conoce tus derechos",
  "resources.section.prep.helper":
    "Recursos educativos para entender tus derechos y prepararte con anticipación.",

  "notFound.title": "No encontramos esa p\u00e1gina",
  "notFound.description": "El enlace puede estar desactualizado o incompleto.",
  "notFound.goHome": "Ir al inicio",
  "notFound.searchSituations": "Buscar situaciones",

  "lang.label": "Idioma",

  // Footer
  "footer.educational": "Solo información educativa.",
  "footer.notLegalAdvice": "No es consejo legal.",
  "footer.lawsVary": "Las leyes varían según la ubicación.",
};

export type TranslationKey = keyof typeof en;

const translations: Record<SupportedLang, Record<TranslationKey, string>> = {
  en,
  es,
};

export function t(lang: SupportedLang, key: TranslationKey): string {
  return translations[lang]?.[key] ?? translations.en[key] ?? key;
}
