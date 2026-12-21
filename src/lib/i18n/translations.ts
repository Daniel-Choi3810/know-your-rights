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
  "situation.vehicle.title": "Someone stopped me in my car",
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
  "detail.scriptMeaning": "Means:",
  "detail.then": "Then:",
  "detail.navigateDetained": "Detained or in custody",
  "detail.readAloud": "Read aloud",
  "detail.stopReading": "Stop reading",
  "detail.share": "Share",
  "detail.linkCopied": "Link copied",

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
  "resources.shareHeader": "Share this app",
  "resources.shareDescription": "Print or share a QR code that opens the app.",
  "resources.shareLinkText": "Print / share QR code",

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
    "Cookie-free, anonymous aggregate analytics with no personal data.",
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

  // Rights Card FAB
  "fab.showRightsCard": "Show Rights Card",
  "rightsCard.fabLabel": "Rights Card",
  "rightsCard.showInstruction": "Show this screen to the officer.",

  // Footer
  "footer.educational": "Educational information only.",
  "footer.notLegalAdvice": "Not legal advice.",
  "footer.lawsVary": "Laws vary by location.",

  // QR page
  "qr.title": "Know Your Rights",
  "qr.tagline": "OFFLINE. PRIVATE. EDUCATIONAL.",
  "qr.imageAlt": "QR code linking to Know Your Rights",
  "qr.scanHint":
    "Scan for step-by-step guidance on what to do and what to say.",
  "qr.openApp": "Open the Know Your Rights app",
  "qr.downloadPdf": "Download printable PDF",
  "qr.saveAsApp": "Save this as an app (optional)",
  "qr.saveAsAppHint": "Saving it lets the app work offline.",
  "qr.iphone": "On iPhone",
  "qr.iphone.safari": "Open in Safari",
  "qr.iphone.share": "Tap the Share button",
  "qr.iphone.addToHome": "Add to Home Screen",
  "qr.android": "On Android",
  "qr.android.chrome": "Open in Chrome",
  "qr.android.menu": "Tap the menu (⋮)",
  "qr.android.addToHome": "Add to Home screen",

  // Content status
  "content.loading": "Loading…",
  "content.error": "Unable to load content.",
  "content.retry": "Retry",

  // Rights card modal
  "rightsCard.dialogLabel": "Your rights card",
  "rightsCard.close": "Close",

  // Wallet rights card
  "walletCard.jump": "Save or print wallet card",
  "walletCard.heading": "Wallet card",
  "walletCard.saveImage": "Save Image",
  "walletCard.printCard": "Print Card",
  "walletCard.saved": "Card saved. You can keep it on your phone.",
  "walletCard.pressAndHold":
    "Press and hold the card, then tap Save to Photos.",
  "walletCard.saveFailed": "Could not save the card. Try again.",
  "walletCard.previewAlt": "Wallet rights card preview",
  "walletCard.qrAlt": "QR code that opens Know Your Rights",

  // Inline script
  "detail.copyPhrase": "Copy phrase",

  // Checklist
  "checklist.steps": "Checklist steps",
  "checklist.step": "Step",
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
  "detail.scriptMeaning": "Significa:",
  "detail.then": "Entonces:",
  "detail.navigateDetained": "Detenido o bajo custodia",
  "detail.readAloud": "Leer en voz alta",
  "detail.stopReading": "Dejar de leer",
  "detail.share": "Compartir",
  "detail.linkCopied": "Enlace copiado",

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
  "resources.shareHeader": "Compartir esta app",
  "resources.shareDescription":
    "Imprima o comparta un código QR que abre la app.",
  "resources.shareLinkText": "Imprimir / compartir código QR",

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
  "about.info.privacy.item1":
    "Analítica anónima y agregada, sin cookies y sin datos personales.",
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

  // Rights Card FAB
  "fab.showRightsCard": "Mostrar tarjeta de derechos",
  "rightsCard.fabLabel": "Tarjeta de Derechos",
  "rightsCard.showInstruction": "Muestre esta pantalla al oficial.",

  // Footer
  "footer.educational": "Solo información educativa.",
  "footer.notLegalAdvice": "No es consejo legal.",
  "footer.lawsVary": "Las leyes varían según la ubicación.",

  // QR page
  "qr.title": "Conoce Tus Derechos",
  "qr.tagline": "SIN CONEXIÓN. PRIVADA. EDUCATIVA.",
  "qr.imageAlt": "Código QR que abre Conoce Tus Derechos",
  "qr.scanHint":
    "Escanee para ver orientación paso a paso sobre qué hacer y qué decir.",
  "qr.openApp": "Abrir la app Conoce Tus Derechos",
  "qr.downloadPdf": "Descargar PDF imprimible",
  "qr.saveAsApp": "Guardar esto como aplicación (opcional)",
  "qr.saveAsAppHint": "Guardarla permite que la app funcione sin conexión.",
  "qr.iphone": "En iPhone",
  "qr.iphone.safari": "Abrir en Safari",
  "qr.iphone.share": "Toque el botón Compartir",
  "qr.iphone.addToHome": "Añadir a pantalla de inicio",
  "qr.android": "En Android",
  "qr.android.chrome": "Abrir en Chrome",
  "qr.android.menu": "Toque el menú (⋮)",
  "qr.android.addToHome": "Añadir a pantalla de inicio",

  // Content status
  "content.loading": "Cargando…",
  "content.error": "No se pudo cargar el contenido.",
  "content.retry": "Reintentar",

  // Rights card modal
  "rightsCard.dialogLabel": "Su tarjeta de derechos",
  "rightsCard.close": "Cerrar",

  "walletCard.jump": "Guardar o imprimir tarjeta de cartera",
  "walletCard.heading": "Tarjeta de cartera",
  "walletCard.saveImage": "Guardar imagen",
  "walletCard.printCard": "Imprimir tarjeta",
  "walletCard.saved": "Tarjeta guardada. Puede conservarla en su teléfono.",
  "walletCard.pressAndHold":
    "Mantenga presionada la tarjeta y luego toque Guardar en Fotos.",
  "walletCard.saveFailed": "No se pudo guardar la tarjeta. Inténtelo de nuevo.",
  "walletCard.previewAlt": "Vista previa de la tarjeta de derechos",
  "walletCard.qrAlt": "Código QR que abre Conoce Tus Derechos",

  // Inline script
  "detail.copyPhrase": "Copiar frase",

  // Checklist
  "checklist.steps": "Pasos de la lista",
  "checklist.step": "Paso",
};

const zh: Record<keyof typeof en, string> = {
  // Navigation
  "nav.home": "首页",
  "nav.search": "搜索",
  "nav.rights": "权利",
  "nav.resources": "资源",
  "nav.about": "关于",
  "nav.situations": "情况",
  "nav.primary": "主要导航",
  "nav.back": "返回",

  // Header
  "header.title": "了解你的权利",
  "header.tagline": "私密 · 离线",
  "header.finishSetup": "↻ 完成设置",
  "header.finishSetupAria": "重新加载页面以完成离线设置",
  "header.offline.ready": "可离线使用",
  "header.offline.reload": "需要重新加载",
  "header.offline.limited": "离线（功能受限）",
  "header.offline.loading": "正在离线加载",

  // Home
  "home.rightsCard.title": "你的基本权利",
  "home.rightsCard.boldText": "查看详细信息",
  "home.rightsCard.rest": "了解你在美国的权利。",
  "home.heading": "现在发生了什么？",
  "home.subheading": "请选择下面的情况",
  "home.viewAll": "查看所有情况 →",

  // Situation titles + hints
  "situation.door.title": "有人在我家门口",
  "situation.door.hint": "了解你的权利",
  "situation.public.title": "在公共场所被拦下",
  "situation.public.hint": "该怎么做",
  "situation.work.title": "在工作场所被拦下",
  "situation.work.hint": "你的工作权利",
  "situation.vehicle.title": "在车里被拦下",
  "situation.vehicle.hint": "交通拦查",
  "situation.detained.title": "我被拘留了",
  "situation.detained.hint": "你的权利很重要",
  "situation.help.title": "我在帮助他人",
  "situation.help.hint": "做一名冷静的旁观者",

  // Situation detail
  "detail.header": "现在该怎么做",
  "detail.checklistHint": "请按顺序进行。点击可勾选。",
  "detail.scriptsHeading": "可以直接说的话",
  "detail.copiedToClipboard": "已复制",
  "detail.conditionalsHeading": "如果发生以下情况…",
  "detail.rightsReference": "权利参考",
  "detail.knowYourRights": "了解你的权利",
  "detail.moreResources": "更多资源",
  "detail.immediateRights": "立即适用的权利",
  "detail.showScript": "显示原话",
  "detail.hideScript": "隐藏原话",
  "detail.say": "说：",
  "detail.scriptMeaning": "意思是：",
  "detail.then": "接下来：",
  "detail.navigateDetained": "被拘留或羁押",
  "detail.readAloud": "朗读",
  "detail.stopReading": "停止朗读",
  "detail.share": "分享",
  "detail.linkCopied": "链接已复制",

  // Search
  "search.heading": "现在发生了什么？",
  "search.moreOptions": "右侧有更多选项 →",
  "search.showingResults": "显示",
  "search.result": "条结果",
  "search.results": "条结果",
  "search.noMatches": "没有匹配结果",
  "search.noMatchesHint": "请尝试其他情况或更换搜索词。",
  "search.searchHere": "在此输入（可选）",
  "search.placeholder": "请输入正在发生的情况",
  "search.searchHereSimple": "在此搜索…",
  "search.reset": "重置",
  "search.clearSearch": "清除搜索",
  "search.clear": "清除",
  "search.filterBy": "按情况筛选",
  "search.resetFilters": "重置筛选",
  "search.chooseText": "或者从下面选择情况",

  // Context labels
  "context.home": "在家中",
  "context.public": "在公共场所",
  "context.vehicle": "在车内",
  "context.work": "在工作场所",
  "context.custody": "拘留 / 羁押",
  "context.witness": "帮助他人",

  // Filter pills
  "filter.home": "家中",
  "filter.public": "公共",
  "filter.work": "工作",
  "filter.vehicle": "车辆",
  "filter.custody": "拘留",
  "filter.witness": "帮助",

  // Rights page
  "rights.title": "立即适用的权利",
  "rights.subtitle": "在美国的许多情况下适用。",
  "rights.searchesWarrants": "搜查与搜查令",
  "rights.rememberThis": "请记住",
  "rights.moreHelp": "更多帮助",
  "rights.amendment": "宪法修正案",
  "rights.amendments": "宪法修正案",

  // Resources
  "resources.title": "资源",
  "resources.intro.title": "帮助与可靠信息",
  "resources.intro.body": "这些资源可帮助你联系本应用以外的支持和信息。",
  "resources.offlineNotice": "离线时，部分链接可能无法打开。",
  "resources.callNow": "立即拨打",
  "resources.website": "网站",
  "resources.disclaimer": "非法律建议。仅供信息参考。",
  "resources.shareHeader": "分享此应用",
  "resources.shareDescription": "打印或分享二维码以打开本应用。",
  "resources.shareLinkText": "打印 / 分享二维码",

  // About
  "about.title": "关于",
  "about.tagline": "离线 · 私密 · 教育用途",
  "about.sourcesTitle": "来源与更新",
  "about.lastReviewed": "最近审查时间",
  "about.reviewedDate": "2026年1月",
  "about.sourcedFrom": "信息来源",
  "about.feedbackTitle": "反馈",
  "about.feedbackBody":
    "有建议或发现错误？请向我们反馈。（离线时链接可能无法使用。）",
  "about.emailUs": "发送邮件",
  "about.emergencyNotice":
    "如遇紧急危险，请立即拨打紧急服务电话（美国：911）。",

  "about.info.whatThisIs.title": "本应用是什么",
  "about.info.whatThisIs.item1":
    "以简单语言介绍在美国与执法人员接触时的基本权利。",
  "about.info.whatThisIs.item2": "提供清晰步骤和示例用语，帮助应对高压力情况。",
  "about.info.whatThisIs.item3": "完全可离线使用，不会收集或存储任何数据。",

  "about.info.whatThisIsNot.title": "本应用不是什么",
  "about.info.whatThisIsNot.item1": "不是法律建议，也不能代替律师。",
  "about.info.whatThisIsNot.item2": "法律和程序因地区和具体情况而异。",
  "about.info.whatThisIsNot.item3":
    "内容仅用于教育用途，可能不适用于所有情况。",

  "about.info.privacy.title": "隐私",
  "about.info.privacy.item1": "使用无 Cookie 的匿名汇总分析，不包含个人数据。",
  "about.info.privacy.item2": "无需账号、登录或提供个人信息。",
  "about.info.privacy.item3": "仅在设备本地保存无障碍设置（如语言）。",

  // Resource section titles & helpers
  "resources.section.helpNow.title": "立即获取帮助",
  "resources.section.helpNow.helper": "可提供指导和支持的全国性机构。",
  "resources.section.legalOrgs.title": "查找移民法律帮助（按地区）",
  "resources.section.legalOrgs.helper": "查找你所在地区可信的法律援助资源。",
  "resources.section.prep.title": "准备与了解你的权利",
  "resources.section.prep.helper": "帮助你提前了解和准备权利的教育资源。",

  // 404
  "notFound.title": "无法找到该页面",
  "notFound.description": "链接可能已失效或不完整。",
  "notFound.goHome": "返回首页",
  "notFound.searchSituations": "搜索情况",

  // Language
  "lang.label": "语言",

  // Rights Card FAB
  "fab.showRightsCard": "显示权利卡",
  "rightsCard.fabLabel": "权利卡",
  "rightsCard.showInstruction": "请将此屏幕出示给执法人员。",

  // Footer
  "footer.educational": "仅供教育用途。",
  "footer.notLegalAdvice": "非法律建议。",
  "footer.lawsVary": "法律因地区而异。",

  // QR page
  "qr.title": "了解你的权利",
  "qr.tagline": "离线。私密。教育用途。",
  "qr.imageAlt": "打开了解你的权利的二维码",
  "qr.scanHint": "扫描即可查看该做什么、该说什么的分步指引。",
  "qr.openApp": "打开了解你的权利应用",
  "qr.downloadPdf": "下载可打印的 PDF",
  "qr.saveAsApp": "将此保存为应用（可选）",
  "qr.saveAsAppHint": "保存后，应用可离线使用。",
  "qr.iphone": "在 iPhone 上",
  "qr.iphone.safari": "在 Safari 中打开",
  "qr.iphone.share": "点击分享按钮",
  "qr.iphone.addToHome": "添加到主屏幕",
  "qr.android": "在 Android 上",
  "qr.android.chrome": "在 Chrome 中打开",
  "qr.android.menu": "点击菜单 (⋮)",
  "qr.android.addToHome": "添加到主屏幕",

  // Content status
  "content.loading": "加载中…",
  "content.error": "无法加载内容。",
  "content.retry": "重试",

  // Rights card modal
  "rightsCard.dialogLabel": "你的权利卡",
  "rightsCard.close": "关闭",

  "walletCard.jump": "保存或打印钱包卡片",
  "walletCard.heading": "钱包卡片",
  "walletCard.saveImage": "保存图片",
  "walletCard.printCard": "打印卡片",
  "walletCard.saved": "卡片已保存。您可以留在手机里。",
  "walletCard.pressAndHold": "请按住卡片，然后点“存储到照片”。",
  "walletCard.saveFailed": "无法保存卡片。请再试一次。",
  "walletCard.previewAlt": "权利卡预览",
  "walletCard.qrAlt": "打开了解你的权利的二维码",

  // Inline script
  "detail.copyPhrase": "复制语句",

  // Checklist
  "checklist.steps": "清单步骤",
  "checklist.step": "步骤",
};

const ko: Record<keyof typeof en, string> = {
  // Navigation
  "nav.home": "홈",
  "nav.search": "검색",
  "nav.rights": "권리",
  "nav.resources": "자료",
  "nav.about": "소개",
  "nav.situations": "상황",
  "nav.primary": "주요 내비게이션",
  "nav.back": "뒤로",

  // Header
  "header.title": "당신의 권리를 아세요",
  "header.tagline": "비공개 · 오프라인",
  "header.finishSetup": "↻ 설정 완료",
  "header.finishSetupAria": "페이지를 새로 고쳐 오프라인 설정을 완료합니다",
  "header.offline.ready": "오프라인 사용 가능",
  "header.offline.reload": "새로 고침 필요",
  "header.offline.limited": "오프라인 (제한됨)",
  "header.offline.loading": "오프라인 로딩 중",

  // Home
  "home.rightsCard.title": "당신의 권리",
  "home.rightsCard.boldText": "자세한 내용을 확인하세요",
  "home.rightsCard.rest": "미국에서의 기본 권리입니다.",
  "home.heading": "지금 어떤 상황인가요?",
  "home.subheading": "아래에서 상황을 선택하세요",
  "home.viewAll": "모든 상황 보기 →",

  // Situation titles + hints
  "situation.door.title": "누군가 문을 두드리고 있어요",
  "situation.door.hint": "당신의 권리 확인",
  "situation.public.title": "공공장소에서 멈춰 세웠어요",
  "situation.public.hint": "어떻게 해야 하나요",
  "situation.work.title": "직장에서 멈춰 세웠어요",
  "situation.work.hint": "직장 내 권리",
  "situation.vehicle.title": "차를 세웠어요",
  "situation.vehicle.hint": "교통 정지 상황",
  "situation.detained.title": "구금되었어요",
  "situation.detained.hint": "당신의 권리는 중요합니다",
  "situation.help.title": "다른 사람을 돕고 있어요",
  "situation.help.hint": "침착한 목격자가 되세요",

  // Situation detail
  "detail.header": "지금 해야 할 일",
  "detail.checklistHint": "순서대로 진행하세요. 누르면 체크됩니다.",
  "detail.scriptsHeading": "그대로 말할 문장",
  "detail.copiedToClipboard": "복사되었습니다",
  "detail.conditionalsHeading": "이런 일이 생기면…",
  "detail.rightsReference": "권리 참고",
  "detail.knowYourRights": "당신의 권리를 아세요",
  "detail.moreResources": "추가 자료",
  "detail.immediateRights": "즉시 적용되는 권리",
  "detail.showScript": "문장 보기",
  "detail.hideScript": "문장 숨기기",
  "detail.say": "말하기:",
  "detail.scriptMeaning": "의미:",
  "detail.then": "그 다음:",
  "detail.navigateDetained": "구금 또는 체포됨",
  "detail.readAloud": "소리 내어 읽기",
  "detail.stopReading": "읽기 중지",
  "detail.share": "공유",
  "detail.linkCopied": "링크가 복사되었습니다",

  // Search
  "search.heading": "지금 어떤 상황인가요?",
  "search.moreOptions": "오른쪽에 더 많은 선택 →",
  "search.showingResults": "표시 중",
  "search.result": "결과",
  "search.results": "결과",
  "search.noMatches": "일치하는 결과가 없습니다",
  "search.noMatchesHint": "다른 상황을 선택하거나 검색어를 바꿔보세요.",
  "search.searchHere": "여기에 입력하세요 (선택)",
  "search.placeholder": "현재 상황을 입력하세요",
  "search.searchHereSimple": "여기에 검색...",
  "search.reset": "초기화",
  "search.clearSearch": "검색 지우기",
  "search.clear": "지우기",
  "search.filterBy": "상황별 필터",
  "search.resetFilters": "필터 초기화",
  "search.chooseText": "또는 아래에서 상황을 선택하세요",

  // Context labels
  "context.home": "집",
  "context.public": "공공장소",
  "context.vehicle": "차 안",
  "context.work": "직장",
  "context.custody": "구금/체포",
  "context.witness": "다른 사람 돕기",

  // Filter pills
  "filter.home": "집",
  "filter.public": "공공",
  "filter.work": "직장",
  "filter.vehicle": "차",
  "filter.custody": "체포",
  "filter.witness": "돕기",

  // Rights page
  "rights.title": "즉시 적용되는 권리",
  "rights.subtitle": "미국의 많은 상황에서 적용됩니다.",
  "rights.searchesWarrants": "수색 및 영장",
  "rights.rememberThis": "기억하세요",
  "rights.moreHelp": "추가 도움",
  "rights.amendment": "수정헌법",
  "rights.amendments": "수정헌법",

  // Resources
  "resources.title": "자료",
  "resources.intro.title": "도움 및 신뢰할 수 있는 정보",
  "resources.intro.body": "이 자료들은 앱 외부의 도움과 정보를 제공합니다.",
  "resources.offlineNotice":
    "오프라인 상태에서는 일부 링크가 열리지 않을 수 있습니다.",
  "resources.callNow": "지금 전화하기",
  "resources.website": "웹사이트",
  "resources.disclaimer": "법률 자문이 아닙니다. 정보 제공 목적입니다.",
  "resources.shareHeader": "이 앱 공유하기",
  "resources.shareDescription":
    "QR 코드를 인쇄하거나 공유하여 앱을 열 수 있습니다.",
  "resources.shareLinkText": "QR 코드 인쇄 / 공유",

  // About
  "about.title": "소개",
  "about.tagline": "오프라인 · 비공개 · 교육용",
  "about.sourcesTitle": "출처 및 업데이트",
  "about.lastReviewed": "마지막 검토",
  "about.reviewedDate": "2026년 1월",
  "about.sourcedFrom": "참고 자료",
  "about.feedbackTitle": "의견 보내기",
  "about.feedbackBody":
    "제안이나 오류가 있으면 알려주세요. (오프라인에서는 링크가 작동하지 않을 수 있습니다.)",
  "about.emailUs": "이메일 보내기",
  "about.emergencyNotice":
    "즉각적인 위험 상황이라면 긴급 서비스(미국: 911)에 전화하세요.",

  "about.info.whatThisIs.title": "이 앱은 무엇인가요",
  "about.info.whatThisIs.item1":
    "미국에서 법 집행 기관과 마주칠 때 필요한 권리를 쉽게 설명합니다.",
  "about.info.whatThisIs.item2":
    "긴급 상황에서 사용할 수 있는 명확한 단계와 예시 문장을 제공합니다.",
  "about.info.whatThisIs.item3":
    "완전히 오프라인으로 작동하며 어떤 데이터도 수집하지 않습니다.",

  "about.info.whatThisIsNot.title": "이 앱은 무엇이 아닌가요",
  "about.info.whatThisIsNot.item1":
    "법률 자문이 아니며 변호사를 대신하지 않습니다.",
  "about.info.whatThisIsNot.item2":
    "법과 절차는 지역과 상황에 따라 다를 수 있습니다.",
  "about.info.whatThisIsNot.item3":
    "교육 목적의 정보이며 모든 상황에 적용되지는 않습니다.",

  "about.info.privacy.title": "개인정보 보호",
  "about.info.privacy.item1":
    "쿠키 없이 익명의 집계 분석만 사용하며 개인정보는 포함하지 않습니다.",
  "about.info.privacy.item2": "계정, 로그인, 개인정보 수집이 없습니다.",
  "about.info.privacy.item3": "언어와 같은 접근성 설정만 기기에 저장됩니다.",

  // Resource section titles & helpers
  "resources.section.helpNow.title": "지금 도움 받기",
  "resources.section.helpNow.helper":
    "전국 단위로 도움을 안내하는 기관들입니다.",
  "resources.section.legalOrgs.title": "이민 법률 도움 찾기 (지역별)",
  "resources.section.legalOrgs.helper":
    "거주 지역에서 신뢰할 수 있는 법률 도움을 찾을 수 있습니다.",
  "resources.section.prep.title": "권리 준비 및 학습",
  "resources.section.prep.helper":
    "권리를 이해하고 준비하는 데 도움이 되는 자료입니다.",

  // 404
  "notFound.title": "페이지를 찾을 수 없습니다",
  "notFound.description": "링크가 오래되었거나 잘못되었을 수 있습니다.",
  "notFound.goHome": "홈으로 이동",
  "notFound.searchSituations": "상황 검색",

  // Language
  "lang.label": "언어",

  // Rights Card FAB
  "fab.showRightsCard": "권리 카드 보기",
  "rightsCard.fabLabel": "권리 카드",
  "rightsCard.showInstruction": "이 화면을 담당자에게 보여주세요.",

  // Footer
  "footer.educational": "교육 목적의 정보입니다.",
  "footer.notLegalAdvice": "법률 자문이 아닙니다.",
  "footer.lawsVary": "법은 지역마다 다를 수 있습니다.",

  // QR page
  "qr.title": "당신의 권리를 아세요",
  "qr.tagline": "오프라인. 비공개. 교육용.",
  "qr.imageAlt": "당신의 권리를 아세요로 연결되는 QR 코드",
  "qr.scanHint": "무엇을 하고 무엇을 말할지 단계별 안내를 보려면 스캔하세요.",
  "qr.openApp": "당신의 권리를 아세요 앱 열기",
  "qr.downloadPdf": "인쇄용 PDF 다운로드",
  "qr.saveAsApp": "앱으로 저장하기 (선택)",
  "qr.saveAsAppHint": "저장하면 앱을 오프라인에서 사용할 수 있습니다.",
  "qr.iphone": "iPhone에서",
  "qr.iphone.safari": "Safari에서 열기",
  "qr.iphone.share": "공유 버튼을 누르세요",
  "qr.iphone.addToHome": "홈 화면에 추가",
  "qr.android": "Android에서",
  "qr.android.chrome": "Chrome에서 열기",
  "qr.android.menu": "메뉴(⋮)를 누르세요",
  "qr.android.addToHome": "홈 화면에 추가",

  // Content status
  "content.loading": "로딩 중…",
  "content.error": "콘텐츠를 불러올 수 없습니다.",
  "content.retry": "다시 시도",

  // Rights card modal
  "rightsCard.dialogLabel": "권리 카드",
  "rightsCard.close": "닫기",

  "walletCard.jump": "지갑 카드 저장 또는 인쇄",
  "walletCard.heading": "지갑 카드",
  "walletCard.saveImage": "이미지 저장",
  "walletCard.printCard": "카드 인쇄",
  "walletCard.saved": "카드가 저장되었습니다. 휴대전화에 보관하세요.",
  "walletCard.pressAndHold":
    "카드를 길게 누른 다음 사진에 저장을 누르세요.",
  "walletCard.saveFailed": "카드를 저장하지 못했습니다. 다시 시도하세요.",
  "walletCard.previewAlt": "권리 카드 미리보기",
  "walletCard.qrAlt": "당신의 권리를 아세요로 연결되는 QR 코드",

  // Inline script
  "detail.copyPhrase": "문장 복사",

  // Checklist
  "checklist.steps": "체크리스트 단계",
  "checklist.step": "단계",
};

const vi: Record<keyof typeof en, string> = {
  // Navigation
  "nav.home": "Trang chủ",
  "nav.search": "Tìm kiếm",
  "nav.rights": "Quyền lợi",
  "nav.resources": "Tài Liệu Cung Cấp",
  "nav.about": "Giới thiệu",
  "nav.situations": "Tình huống",
  "nav.primary": "Điều hướng chính",
  "nav.back": "Quay lại",

  // Header
  "header.title": "Biết Quyền Của Bạn",
  "header.tagline": "Riêng tư · Ngoại mạng",
  "header.finishSetup": "↻ Hoàn tất cài đặt",
  "header.finishSetupAria": "Tải lại trang để hoàn tất cài đặt ngoại mạng",
  "header.offline.ready": "Sẵn sàng dùng ngoại mạng",
  "header.offline.reload": "Cần tải lại",
  "header.offline.limited": "Ngoại mạng (giới hạn)",
  "header.offline.loading": "Đang tải ngoại mạng",

  // Home
  "home.rightsCard.title": "Quyền Của Bạn",
  "home.rightsCard.boldText": "Xem thêm thông tin",
  "home.rightsCard.rest": "về các quyền của bạn tại Hoa Kỳ.",
  "home.heading": "Chuyện gì đang xảy ra?",
  "home.subheading": "Chọn một tình huống bên dưới",
  "home.viewAll": "Xem tất cả tình huống →",

  // Situation titles + hints
  "situation.door.title": "Có người ở trước cửa nhà tôi",
  "situation.door.hint": "Biết quyền của bạn",
  "situation.public.title": "Tôi bị chặn ở nơi công cộng",
  "situation.public.hint": "Cần làm gì",
  "situation.work.title": "Tôi bị chặn tại nơi làm việc",
  "situation.work.hint": "Quyền tại nơi làm việc",
  "situation.vehicle.title": "Tôi bị chặn khi đang lái xe",
  "situation.vehicle.hint": "Dừng xe & giao thông",
  "situation.detained.title": "Tôi bị tạm giữ",
  "situation.detained.hint": "Quyền của bạn rất quan trọng",
  "situation.help.title": "Tôi đang giúp người khác",
  "situation.help.hint": "Làm nhân chứng bình tĩnh",

  // Situation detail
  "detail.header": "Việc cần làm ngay",
  "detail.checklistHint": "Thực hiện theo thứ tự. Nhấn để đánh dấu.",
  "detail.scriptsHeading": "Câu nói có thể dùng",
  "detail.copiedToClipboard": "Đã sao chép",
  "detail.conditionalsHeading": "Nếu điều này xảy ra…",
  "detail.rightsReference": "Tham khảo quyền lợi",
  "detail.knowYourRights": "Biết quyền của bạn",
  "detail.moreResources": "Tài nguyên thêm",
  "detail.immediateRights": "Quyền Áp Dụng Tức Thời",
  "detail.showScript": "Hiện câu nói",
  "detail.hideScript": "Ẩn câu nói",
  "detail.say": "Nói:",
  "detail.scriptMeaning": "Có nghĩa là:",
  "detail.then": "Sau đó:",
  "detail.navigateDetained": "Bị tạm giữ hoặc giam giữ",
  "detail.readAloud": "Đọc to",
  "detail.stopReading": "Dừng đọc",
  "detail.share": "Chia sẻ",
  "detail.linkCopied": "Đã sao chép liên kết",

  // Search
  "search.heading": "Chuyện gì đang xảy ra?",
  "search.moreOptions": "Có thêm lựa chọn bên phải →",
  "search.showingResults": "Đang hiển thị",
  "search.result": "kết quả",
  "search.results": "kết quả",
  "search.noMatches": "Không tìm thấy kết quả",
  "search.noMatchesHint": "Thử chọn tình huống khác hoặc đổi từ khóa.",
  "search.searchHere": "Nhập tại đây (không bắt buộc)",
  "search.placeholder": "Nhập tình huống đang xảy ra",
  "search.searchHereSimple": "Tìm kiếm tại đây...",
  "search.reset": "Đặt lại",
  "search.clearSearch": "Xóa tìm kiếm",
  "search.clear": "Xóa",
  "search.filterBy": "Lọc theo tình huống",
  "search.resetFilters": "Đặt lại bộ lọc",
  "search.chooseText": "Hoặc chọn một tình huống bên dưới",

  // Context labels
  "context.home": "Ở nhà",
  "context.public": "Nơi công cộng",
  "context.vehicle": "Trong xe",
  "context.work": "Nơi làm việc",
  "context.custody": "Tạm giữ / giam giữ",
  "context.witness": "Giúp người khác",

  // Filter pills
  "filter.home": "Nhà",
  "filter.public": "Công cộng",
  "filter.work": "Công việc",
  "filter.vehicle": "Xe",
  "filter.custody": "Bị giữ",
  "filter.witness": "Giúp đỡ",

  // Rights page
  "rights.title": "Quyền Áp Dụng Tức Thời",
  "rights.subtitle": "Áp dụng trong nhiều tình huống tại Hoa Kỳ.",
  "rights.searchesWarrants": "Khám xét & lệnh khám xét",
  "rights.rememberThis": "Hãy nhớ",
  "rights.moreHelp": "Thêm trợ giúp",
  "rights.amendment": "Tu chính án",
  "rights.amendments": "Tu chính án",

  // Resources
  "resources.title": "Tài Liệu Cung Cấp",
  "resources.intro.title": "Hỗ trợ & thông tin đáng tin cậy",
  "resources.intro.body":
    "Các tài nguyên này giúp bạn kết nối với sự hỗ trợ bên ngoài ứng dụng.",
  "resources.offlineNotice":
    "Một số liên kết có thể không mở được khi ngoại mạng.",
  "resources.callNow": "Gọi ngay",
  "resources.website": "Trang web",
  "resources.disclaimer":
    "Không phải tư vấn pháp lý. Chỉ dùng cho mục đích cung cấp thông tin.",
  "resources.shareHeader": "Chia sẻ ứng dụng này",
  "resources.shareDescription": "In hoặc chia sẻ mã QR để mở ứng dụng.",
  "resources.shareLinkText": "In / chia sẻ mã QR",

  // About
  "about.title": "Giới thiệu",
  "about.tagline": "Ngoại mạng · Riêng tư · Giáo dục",
  "about.sourcesTitle": "Nguồn & cập nhật",
  "about.lastReviewed": "Xem xét lần cuối",
  "about.reviewedDate": "Tháng 1 năm 2026",
  "about.sourcedFrom": "Tham khảo từ",
  "about.feedbackTitle": "Góp ý",
  "about.feedbackBody":
    "Có đề xuất hoặc phát hiện lỗi? Hãy gửi góp ý cho chúng tôi. (Liên kết có thể không hoạt động khi ngoại mạng.)",
  "about.emailUs": "Gửi email",
  "about.emergencyNotice":
    "Nếu bạn đang gặp nguy hiểm ngay lập tức, hãy gọi dịch vụ khẩn cấp (911 tại Hoa Kỳ).",

  "about.info.whatThisIs.title": "Ứng dụng này là gì",
  "about.info.whatThisIs.item1":
    "Thông tin quyền lợi bằng ngôn ngữ đơn giản khi tiếp xúc với cơ quan thực thi pháp luật tại Hoa Kỳ.",
  "about.info.whatThisIs.item2":
    "Hướng dẫn rõ ràng và câu nói mẫu để dùng trong tình huống căng thẳng.",
  "about.info.whatThisIs.item3":
    "Hoạt động hoàn toàn ngoại mạng — không thu thập hoặc lưu trữ dữ liệu.",

  "about.info.whatThisIsNot.title": "Ứng dụng này không phải là",
  "about.info.whatThisIsNot.item1":
    "Không phải tư vấn pháp lý và không thay thế luật sư.",
  "about.info.whatThisIsNot.item2":
    "Luật pháp và thủ tục có thể khác nhau tùy địa phương và tình huống.",
  "about.info.whatThisIsNot.item3":
    "Thông tin mang tính giáo dục và có thể không áp dụng cho mọi trường hợp.",

  "about.info.privacy.title": "Quyền riêng tư",
  "about.info.privacy.item1":
    "Phân tích tổng hợp ẩn danh, không dùng cookie và không có dữ liệu cá nhân.",
  "about.info.privacy.item2":
    "Không tài khoản, không đăng nhập, không thu thập thông tin cá nhân.",
  "about.info.privacy.item3":
    "Chỉ lưu cài đặt hỗ trợ truy cập (như ngôn ngữ) trên thiết bị của bạn.",

  // Resource section titles & helpers
  "resources.section.helpNow.title": "Nhận trợ giúp ngay",
  "resources.section.helpNow.helper":
    "Các tổ chức trên toàn quốc có thể hướng dẫn bạn tìm hỗ trợ.",
  "resources.section.legalOrgs.title":
    "Tìm hỗ trợ pháp lý di trú (theo khu vực)",
  "resources.section.legalOrgs.helper":
    "Danh mục đáng tin cậy để tìm hỗ trợ pháp lý nơi bạn sống.",
  "resources.section.prep.title": "Chuẩn bị & tìm hiểu quyền lợi",
  "resources.section.prep.helper":
    "Tài nguyên giáo dục giúp bạn hiểu và chuẩn bị về quyền lợi của mình.",

  // 404
  "notFound.title": "Không tìm thấy trang",
  "notFound.description": "Liên kết có thể đã cũ hoặc không đầy đủ.",
  "notFound.goHome": "Về trang chủ",
  "notFound.searchSituations": "Tìm kiếm tình huống",

  // Language
  "lang.label": "Ngôn ngữ",

  // Rights Card FAB
  "fab.showRightsCard": "Hiện th\u1ebb quy\u1ec1n l\u1ee3i",
  "rightsCard.fabLabel": "Thẻ Quyền Lợi",
  "rightsCard.showInstruction": "Hãy đưa màn hình này cho viên chức xem.",

  // Footer
  "footer.educational": "Chỉ dùng cho mục đích giáo dục.",
  "footer.notLegalAdvice": "Không phải tư vấn pháp lý.",
  "footer.lawsVary": "Luật pháp khác nhau tùy địa phương.",

  // QR page
  "qr.title": "Biết Quyền Của Bạn",
  "qr.tagline": "NGOẠI MẠNG. RIÊNG TƯ. GIÁO DỤC.",
  "qr.imageAlt": "Mã QR dẫn đến Biết Quyền Của Bạn",
  "qr.scanHint":
    "Quét để xem hướng dẫn từng bước về việc cần làm và cần nói.",
  "qr.openApp": "Mở ứng dụng Biết Quyền Của Bạn",
  "qr.downloadPdf": "Tải PDF để in",
  "qr.saveAsApp": "Lưu thành ứng dụng (không bắt buộc)",
  "qr.saveAsAppHint": "Lưu lại giúp ứng dụng hoạt động khi ngoại mạng.",
  "qr.iphone": "Trên iPhone",
  "qr.iphone.safari": "Mở trong Safari",
  "qr.iphone.share": "Nhấn nút Chia sẻ",
  "qr.iphone.addToHome": "Thêm vào Màn hình chính",
  "qr.android": "Trên Android",
  "qr.android.chrome": "Mở trong Chrome",
  "qr.android.menu": "Nhấn menu (⋮)",
  "qr.android.addToHome": "Thêm vào Màn hình chính",

  // Content status
  "content.loading": "Đang tải…",
  "content.error": "Không thể tải nội dung.",
  "content.retry": "Thử lại",

  // Rights card modal
  "rightsCard.dialogLabel": "Thẻ quyền lợi của bạn",
  "rightsCard.close": "Đóng",

  "walletCard.jump": "Lưu hoặc in thẻ ví",
  "walletCard.heading": "Thẻ ví",
  "walletCard.saveImage": "Lưu ảnh",
  "walletCard.printCard": "In thẻ",
  "walletCard.saved": "Đã lưu thẻ. Bạn có thể giữ trên điện thoại.",
  "walletCard.pressAndHold": "Nhấn giữ thẻ, rồi nhấn Lưu vào Ảnh.",
  "walletCard.saveFailed": "Không lưu được thẻ. Hãy thử lại.",
  "walletCard.previewAlt": "Xem trước thẻ quyền lợi",
  "walletCard.qrAlt": "Mã QR dẫn đến Biết Quyền Của Bạn",

  // Inline script
  "detail.copyPhrase": "Sao chép câu nói",

  // Checklist
  "checklist.steps": "Các bước danh sách kiểm tra",
  "checklist.step": "Bước",
};

export type TranslationKey = keyof typeof en;

export const translations: Record<
  SupportedLang,
  Record<TranslationKey, string>
> = {
  en,
  es,
  zh,
  ko,
  vi,
};

export function t(lang: SupportedLang, key: TranslationKey): string {
  return translations[lang]?.[key] ?? translations.en[key] ?? key;
}
