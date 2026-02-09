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
  "detail.scriptMeaning": "Means:",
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
  "detail.scriptMeaning": "Significa:",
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

const zh: Record<keyof typeof en, string> = {
  "nav.home": "首页",
  "nav.search": "搜索",
  "nav.rights": "权利",
  "nav.resources": "资源",
  "nav.about": "关于",
  "nav.situations": "情境",
  "nav.primary": "主导航",
  "nav.back": "返回",

  "header.title": "了解你的权利",
  "header.tagline": "私密且可离线使用",
  "header.finishSetup": "\u21bb 完成设置",
  "header.finishSetupAria": "重新加载页面以完成离线设置",
  "header.offline.ready": "离线就绪",
  "header.offline.reload": "重新加载以完成",
  "header.offline.limited": "离线（有限）",
  "header.offline.loading": "离线加载中",

  "home.rightsCard.title": "了解你的权利",
  "home.rightsCard.boldText": "查看更多信息",
  "home.rightsCard.rest": "关于你在美国的权利。",
  "home.heading": "正在发生什么？",
  "home.subheading": "选择下面的情境",
  "home.viewAll": "查看所有情境 \u2192",

  "situation.door.title": "有人在敲我的门",
  "situation.door.hint": "了解你的权利",
  "situation.public.title": "有人在公共场合拦住了我",
  "situation.public.hint": "该怎么做",
  "situation.work.title": "有人在工作场所拦住了我",
  "situation.work.hint": "你的工作权利",
  "situation.vehicle.title": "有人在车里拦住了我",
  "situation.vehicle.hint": "交通拦截等",
  "situation.detained.title": "有人拘留了我",
  "situation.detained.hint": "你的权利很重要",
  "situation.help.title": "我正在帮助别人",
  "situation.help.hint": "做一个好证人",

  "detail.header": "现在该怎么做",
  "detail.checklistHint": "按顺序执行。点击以勾选。",
  "detail.scriptsHeading": "要说的原话",
  "detail.copiedToClipboard": "已复制到剪贴板",
  "detail.conditionalsHeading": "如果发生这种情况\u2026",
  "detail.rightsReference": "参考",
  "detail.knowYourRights": "了解你的权利",
  "detail.moreResources": "更多资源",
  "detail.immediateRights": "基本权利",
  "detail.showScript": "显示原话",
  "detail.hideScript": "隐藏原话",
  "detail.say": "说：",
  "detail.scriptMeaning": "意思是：",
  "detail.then": "然后：",
  "detail.navigateDetained": "被拘留或羁押",

  "search.heading": "正在发生什么？",
  "search.moreOptions": "右侧有更多选项 \u2192",
  "search.showingResults": "显示",
  "search.result": "个结果",
  "search.results": "个结果",
  "search.noMatches": "没有匹配",
  "search.noMatchesHint": "尝试其他情境或使用按词搜索。",
  "search.searchHere": "在此搜索（可选）",
  "search.placeholder": "输入正在发生的事情",
  "search.searchHereSimple": "在此搜索...",
  "search.reset": "重置",
  "search.clearSearch": "清除搜索",
  "search.clear": "清除",
  "search.filterBy": "按情境筛选",
  "search.resetFilters": "重置筛选",
  "search.chooseText": "或选择下面的情境",

  "context.home": "在家",
  "context.public": "在公共场合",
  "context.vehicle": "在车内",
  "context.work": "在工作中",
  "context.custody": "被拘留/羁押",
  "context.witness": "帮助别人",

  "filter.home": "家",
  "filter.public": "公共",
  "filter.work": "工作",
  "filter.vehicle": "车辆",
  "filter.custody": "拘留",
  "filter.witness": "帮助",

  "rights.title": "基本权利",
  "rights.subtitle": "这些权利适用于美国的许多情况。",
  "rights.searchesWarrants": "搜查与搜查令",
  "rights.rememberThis": "请记住",
  "rights.moreHelp": "更多帮助",
  "rights.amendment": "修正案",
  "rights.amendments": "修正案",

  "resources.title": "资源",
  "resources.intro.title": "帮助和可信信息",
  "resources.intro.body": "这些资源将你与本应用之外的帮助和信息联系起来。",
  "resources.offlineNotice": "离线时某些链接可能无法打开。",
  "resources.callNow": "立即拨打",
  "resources.website": "网站",
  "resources.disclaimer": "非法律建议。资源仅供参考。",
  "resources.shareHeader": "分享此应用",
  "resources.shareDescription": "打印或分享可打开该应用的二维码。",
  "resources.shareLinkText": "打印 / 分享二维码",

  "about.title": "关于",
  "about.tagline": "离线、私密、教育性。",
  "about.sourcesTitle": "来源与更新",
  "about.lastReviewed": "最后审核",
  "about.reviewedDate": "2026年1月",
  "about.sourcedFrom": "信息来源",
  "about.feedbackTitle": "反馈",
  "about.feedbackBody":
    "有建议或发现错误？请发送反馈（离线时链接可能无法使用）。",
  "about.emailUs": "给我们发邮件",
  "about.emergencyNotice":
    "如果你处于紧急危险中，请立即拨打紧急服务电话（美国为911）。",

  "about.info.whatThisIs.title": "这个应用是什么",
  "about.info.whatThisIs.item1":
    "用通俗语言介绍在常见情况下与执法人员互动时的权利信息。",
  "about.info.whatThisIs.item2":
    "清晰、结构化的信息和示例用语，供人们在高压时刻选择使用。",
  "about.info.whatThisIs.item3":
    "完全离线运行——我们的服务器不收集或存储任何数据。",

  "about.info.whatThisIsNot.title": "这个应用不是什么",
  "about.info.whatThisIsNot.item1": "不是法律建议，也不能替代律师。",
  "about.info.whatThisIsNot.item2": "法律和程序因管辖区和个人情况而异。",
  "about.info.whatThisIsNot.item3":
    "本信息具有教育性质，可能不适用于所有情况。",

  "about.info.privacy.title": "隐私",
  "about.info.privacy.item1": "无追踪、无分析、无第三方服务。",
  "about.info.privacy.item2": "无账户、无登录、不收集个人信息。",
  "about.info.privacy.item3": "只有无障碍设置（如语言）存储在你的设备本地。",

  "resources.section.helpNow.title": "立即获取帮助",
  "resources.section.helpNow.helper": "可以为你提供帮助指引的全国性组织。",
  "resources.section.legalOrgs.title": "查找移民法律帮助（按地区）",
  "resources.section.legalOrgs.helper":
    "可信赖的目录，帮助你找到所在地的合格法律援助。",
  "resources.section.prep.title": "准备并了解你的权利",
  "resources.section.prep.helper": "帮助你了解和准备自身权利的教育资源。",

  "notFound.title": "找不到该页面",
  "notFound.description": "链接可能已过期或不完整。",
  "notFound.goHome": "返回首页",
  "notFound.searchSituations": "搜索情境",

  "lang.label": "语言",

  // Footer
  "footer.educational": "仅供教育参考。",
  "footer.notLegalAdvice": "非法律建议。",
  "footer.lawsVary": "法律因地区而异。",
};

const ko: Record<keyof typeof en, string> = {
  "nav.home": "홈",
  "nav.search": "검색",
  "nav.rights": "권리",
  "nav.resources": "자료",
  "nav.about": "소개",
  "nav.situations": "상황",
  "nav.primary": "기본 탐색",
  "nav.back": "뒤로",

  "header.title": "당신의 권리를 알아보세요",
  "header.tagline": "비공개 및 오프라인",
  "header.finishSetup": "↻ 설정 완료",
  "header.finishSetupAria": "페이지를 새로고침하여 오프라인 설정 완료",
  "header.offline.ready": "오프라인 준비 완료",
  "header.offline.reload": "새로고침하여 완료",
  "header.offline.limited": "오프라인 (제한적)",
  "header.offline.loading": "오프라인 로딩 중",

  "home.rightsCard.title": "당신의 권리를 알아보세요",
  "home.rightsCard.boldText": "자세히 보기",
  "home.rightsCard.rest": "미국에서의 권리에 대해.",
  "home.heading": "지금 무슨 일이 일어나고 있나요?",
  "home.subheading": "아래에서 상황을 선택하세요",
  "home.viewAll": "모든 상황 보기 →",

  "situation.door.title": "누군가 내 집 문 앞에 있다",
  "situation.door.hint": "권리를 알아보세요",
  "situation.public.title": "공공장소에서 누군가 나를 세웠다",
  "situation.public.hint": "어떻게 해야 하는지",
  "situation.work.title": "직장에서 누군가 나를 세웠다",
  "situation.work.hint": "직장에서의 권리",
  "situation.vehicle.title": "차량에서 누군가 나를 세웠다",
  "situation.vehicle.hint": "교통 정지 등",
  "situation.detained.title": "누군가 나를 구금했다",
  "situation.detained.hint": "당신의 권리가 중요합니다",
  "situation.help.title": "다른 사람을 돕고 있다",
  "situation.help.hint": "좋은 목격자 되기",

  "detail.header": "지금 해야 할 일",
  "detail.checklistHint": "순서대로 하세요. 탭하여 체크하세요.",
  "detail.scriptsHeading": "말해야 할 정확한 문구",
  "detail.copiedToClipboard": "클립보드에 복사됨",
  "detail.conditionalsHeading": "이런 일이 일어나면…",
  "detail.rightsReference": "참고",
  "detail.knowYourRights": "당신의 권리를 알아보세요",
  "detail.moreResources": "더 많은 자료",
  "detail.immediateRights": "기본 권리",
  "detail.showScript": "정확한 문구 보기",
  "detail.hideScript": "정확한 문구 숨기기",
  "detail.say": "말하세요:",
  "detail.scriptMeaning": "뜻:",
  "detail.then": "그 다음:",
  "detail.navigateDetained": "구금 또는 체포",

  "search.heading": "지금 무슨 일이 일어나고 있나요?",
  "search.moreOptions": "오른쪽에 더 많은 옵션 →",
  "search.showingResults": "표시 중",
  "search.result": "개 결과",
  "search.results": "개 결과",
  "search.noMatches": "일치하는 결과 없음",
  "search.noMatchesHint": "다른 상황을 시도하거나 단어로 검색하세요.",
  "search.searchHere": "여기서 검색 (선택 사항)",
  "search.placeholder": "무슨 일이 일어나고 있는지 입력하세요",
  "search.searchHereSimple": "여기서 검색...",
  "search.reset": "초기화",
  "search.clearSearch": "검색 지우기",
  "search.clear": "지우기",
  "search.filterBy": "상황별 필터",
  "search.resetFilters": "필터 초기화",
  "search.chooseText": "또는 아래에서 상황을 선택하세요",

  "context.home": "집에서",
  "context.public": "공공장소에서",
  "context.vehicle": "차량 안에서",
  "context.work": "직장에서",
  "context.custody": "구금/체포",
  "context.witness": "다른 사람 돕기",

  "filter.home": "집",
  "filter.public": "공공",
  "filter.work": "직장",
  "filter.vehicle": "차량",
  "filter.custody": "구금",
  "filter.witness": "돕기",

  "rights.title": "기본 권리",
  "rights.subtitle": "이 권리들은 미국의 많은 상황에서 적용됩니다.",
  "rights.searchesWarrants": "수색 및 영장",
  "rights.rememberThis": "기억하세요",
  "rights.moreHelp": "더 많은 도움",
  "rights.amendment": "수정 조항",
  "rights.amendments": "수정 조항",

  "resources.title": "자료",
  "resources.intro.title": "도움과 신뢰할 수 있는 정보",
  "resources.intro.body":
    "이 자료들은 이 앱 외부의 도움과 정보를 연결해 줍니다.",
  "resources.offlineNotice":
    "오프라인 상태에서는 일부 링크가 열리지 않을 수 있습니다.",
  "resources.callNow": "지금 전화하기",
  "resources.website": "웹사이트",
  "resources.disclaimer":
    "법률 자문이 아닙니다. 자료는 정보 제공 목적으로 제공됩니다.",
  "resources.shareHeader": "이 앱 공유하기",
  "resources.shareDescription": "이 앱을 여는 QR 코드를 인쇄하거나 공유하세요.",
  "resources.shareLinkText": "QR 코드 인쇄 / 공유",

  "about.title": "소개",
  "about.tagline": "오프라인, 비공개, 교육용.",
  "about.sourcesTitle": "출처 및 업데이트",
  "about.lastReviewed": "최종 검토",
  "about.reviewedDate": "2026년 1월",
  "about.sourcedFrom": "참고 자료",
  "about.feedbackTitle": "피드백",
  "about.feedbackBody":
    "제안이 있거나 오류를 발견하셨나요? 피드백을 보내 주세요 (오프라인에서는 링크가 작동하지 않을 수 있습니다).",
  "about.emailUs": "이메일 보내기",
  "about.emergencyNotice":
    "즉각적인 위험에 처해 있다면, 긴급 서비스(미국에서는 911)에 즉시 전화하세요.",

  "about.info.whatThisIs.title": "이 앱이란",
  "about.info.whatThisIs.item1":
    "일반적인 상황에서 법 집행 기관과의 상호 작용에 대한 쉬운 언어의 권리 정보입니다.",
  "about.info.whatThisIs.item2":
    "높은 스트레스 상황에서 사용할 수 있는 명확하고 구조화된 정보와 예시 문구입니다.",
  "about.info.whatThisIs.item3":
    "완전히 오프라인으로 작동합니다—서버에서 데이터를 수집하거나 저장하지 않습니다.",

  "about.info.whatThisIsNot.title": "이 앱이 아닌 것",
  "about.info.whatThisIsNot.item1":
    "법률 자문이 아니며 변호사를 대신하지 않습니다.",
  "about.info.whatThisIsNot.item2":
    "법률과 절차는 관할권과 개인 상황에 따라 다릅니다.",
  "about.info.whatThisIsNot.item3":
    "이 정보는 교육 목적이며 모든 상황에 적용되지 않을 수 있습니다.",

  "about.info.privacy.title": "개인정보 보호",
  "about.info.privacy.item1": "추적, 분석 또는 제3자 서비스가 없습니다.",
  "about.info.privacy.item2": "계정, 로그인 또는 개인 정보 수집이 없습니다.",
  "about.info.privacy.item3":
    "접근성 설정(예: 언어)만 기기에 로컬로 저장됩니다.",

  "resources.section.helpNow.title": "지금 도움 받기",
  "resources.section.helpNow.helper": "도움을 안내할 수 있는 전국 기관입니다.",
  "resources.section.legalOrgs.title": "이민 법률 도움 찾기 (지역별)",
  "resources.section.legalOrgs.helper":
    "거주 지역에서 자격을 갖춘 법률 도움을 찾을 수 있는 신뢰할 수 있는 디렉토리입니다.",
  "resources.section.prep.title": "준비하고 권리를 알아보세요",
  "resources.section.prep.helper":
    "권리를 이해하고 준비하기 위한 교육 자료입니다.",

  "notFound.title": "해당 페이지를 찾을 수 없습니다",
  "notFound.description": "링크가 오래되었거나 불완전할 수 있습니다.",
  "notFound.goHome": "홈으로 가기",
  "notFound.searchSituations": "상황 검색",

  "lang.label": "언어",

  "footer.educational": "교육 정보만 제공합니다.",
  "footer.notLegalAdvice": "법률 자문이 아닙니다.",
  "footer.lawsVary": "법률은 지역마다 다릅니다.",
};

const vi: Record<keyof typeof en, string> = {
  "nav.home": "Trang chủ",
  "nav.search": "Tìm kiếm",
  "nav.rights": "Quyền",
  "nav.resources": "Tài nguyên",
  "nav.about": "Giới thiệu",
  "nav.situations": "Tình huống",
  "nav.primary": "Thanh điều hướng chính",
  "nav.back": "Quay lại",

  "header.title": "Biết quyền của bạn",
  "header.tagline": "Riêng tư và ngoại tuyến",
  "header.finishSetup": "↻ Hoàn tất cài đặt",
  "header.finishSetupAria": "Tải lại trang để hoàn tất cài đặt ngoại tuyến",
  "header.offline.ready": "Sẵn sàng ngoại tuyến",
  "header.offline.reload": "Tải lại để hoàn tất",
  "header.offline.limited": "Ngoại tuyến (hạn chế)",
  "header.offline.loading": "Đang tải ngoại tuyến",

  "home.rightsCard.title": "Biết quyền của bạn",
  "home.rightsCard.boldText": "Xem thêm thông tin",
  "home.rightsCard.rest": "về quyền của bạn tại Hoa Kỳ.",
  "home.heading": "Chuyện gì đang xảy ra?",
  "home.subheading": "Chọn một tình huống bên dưới",
  "home.viewAll": "Xem tất cả tình huống →",

  "situation.door.title": "Có ai đó ở trước cửa nhà tôi",
  "situation.door.hint": "Biết quyền của bạn",
  "situation.public.title": "Ai đó chặn tôi ở nơi công cộng",
  "situation.public.hint": "Phải làm gì",
  "situation.work.title": "Ai đó chặn tôi ở nơi làm việc",
  "situation.work.hint": "Quyền tại nơi làm việc",
  "situation.vehicle.title": "Ai đó chặn xe tôi lại",
  "situation.vehicle.hint": "Dừng xe kiểm tra & hơn nữa",
  "situation.detained.title": "Ai đó đã tạm giữ tôi",
  "situation.detained.hint": "Quyền của bạn rất quan trọng",
  "situation.help.title": "Tôi đang giúp đỡ người khác",
  "situation.help.hint": "Làm nhân chứng tốt",

  "detail.header": "Cần làm gì bây giờ",
  "detail.checklistHint": "Làm theo thứ tự. Nhấn để đánh dấu.",
  "detail.scriptsHeading": "Câu nói chính xác",
  "detail.copiedToClipboard": "Đã sao chép vào clipboard",
  "detail.conditionalsHeading": "Nếu điều này xảy ra…",
  "detail.rightsReference": "Tham khảo",
  "detail.knowYourRights": "Biết quyền của bạn",
  "detail.moreResources": "Thêm tài nguyên",
  "detail.immediateRights": "Quyền cơ bản",
  "detail.showScript": "Hiện câu nói chính xác",
  "detail.hideScript": "Ẩn câu nói chính xác",
  "detail.say": "Nói:",
  "detail.scriptMeaning": "Nghĩa là:",
  "detail.then": "Sau đó:",
  "detail.navigateDetained": "Bị tạm giữ hoặc giam giữ",

  "search.heading": "Chuyện gì đang xảy ra?",
  "search.moreOptions": "Thêm tùy chọn bên phải →",
  "search.showingResults": "Đang hiển thị",
  "search.result": "kết quả",
  "search.results": "kết quả",
  "search.noMatches": "Không có kết quả",
  "search.noMatchesHint": "Thử tình huống khác hoặc tìm theo từ khóa.",
  "search.searchHere": "Tìm ở đây (không bắt buộc)",
  "search.placeholder": "Nhập điều đang xảy ra",
  "search.searchHereSimple": "Tìm ở đây...",
  "search.reset": "Đặt lại",
  "search.clearSearch": "Xóa tìm kiếm",
  "search.clear": "Xóa",
  "search.filterBy": "Lọc theo tình huống",
  "search.resetFilters": "Đặt lại bộ lọc",
  "search.chooseText": "Hoặc chọn một tình huống bên dưới",

  "context.home": "Ở nhà",
  "context.public": "Nơi công cộng",
  "context.vehicle": "Trong xe",
  "context.work": "Tại nơi làm việc",
  "context.custody": "Bị tạm giữ/giam giữ",
  "context.witness": "Giúp đỡ người khác",

  "filter.home": "Nhà",
  "filter.public": "Công cộng",
  "filter.work": "Công việc",
  "filter.vehicle": "Xe",
  "filter.custody": "Tạm giữ",
  "filter.witness": "Giúp đỡ",

  "rights.title": "Quyền cơ bản",
  "rights.subtitle":
    "Những quyền này áp dụng trong nhiều tình huống tại Hoa Kỳ.",
  "rights.searchesWarrants": "Khám xét & Lệnh",
  "rights.rememberThis": "Hãy nhớ điều này",
  "rights.moreHelp": "Thêm trợ giúp",
  "rights.amendment": "Tu chính án",
  "rights.amendments": "Tu chính án",

  "resources.title": "Tài nguyên",
  "resources.intro.title": "Trợ giúp & thông tin đáng tin cậy",
  "resources.intro.body":
    "Những tài nguyên này kết nối bạn với sự trợ giúp và thông tin bên ngoài ứng dụng này.",
  "resources.offlineNotice":
    "Một số liên kết có thể không mở được khi ngoại tuyến.",
  "resources.callNow": "Gọi ngay",
  "resources.website": "Trang web",
  "resources.disclaimer":
    "Không phải tư vấn pháp lý. Tài nguyên được cung cấp cho mục đích thông tin.",
  "resources.shareHeader": "Chia sẻ ứng dụng này",
  "resources.shareDescription": "In hoặc chia sẻ mã QR để mở ứng dụng.",
  "resources.shareLinkText": "In / chia sẻ mã QR",

  "about.title": "Giới thiệu",
  "about.tagline": "Ngoại tuyến, riêng tư, giáo dục.",
  "about.sourcesTitle": "Nguồn & cập nhật",
  "about.lastReviewed": "Lần xem xét cuối",
  "about.reviewedDate": "Tháng 1, 2026",
  "about.sourcedFrom": "Dựa trên",
  "about.feedbackTitle": "Phản hồi",
  "about.feedbackBody":
    "Có đề xuất hoặc phát hiện lỗi? Gửi phản hồi cho chúng tôi (liên kết có thể không hoạt động khi ngoại tuyến).",
  "about.emailUs": "Gửi email",
  "about.emergencyNotice":
    "Nếu bạn đang gặp nguy hiểm, hãy gọi dịch vụ khẩn cấp (911 tại Hoa Kỳ) ngay lập tức.",

  "about.info.whatThisIs.title": "Ứng dụng này là gì",
  "about.info.whatThisIs.item1":
    "Thông tin về quyền bằng ngôn ngữ dễ hiểu cho các tình huống gặp cơ quan thực thi pháp luật.",
  "about.info.whatThisIs.item2":
    "Thông tin rõ ràng, có cấu trúc và các cụm từ mẫu mà mọi người có thể sử dụng trong những lúc căng thẳng.",
  "about.info.whatThisIs.item3":
    "Hoạt động hoàn toàn ngoại tuyến—không thu thập hoặc lưu trữ dữ liệu trên máy chủ.",

  "about.info.whatThisIsNot.title": "Ứng dụng này không phải là gì",
  "about.info.whatThisIsNot.item1":
    "Không phải tư vấn pháp lý và không thay thế luật sư.",
  "about.info.whatThisIsNot.item2":
    "Luật pháp và thủ tục khác nhau tùy theo khu vực và hoàn cảnh cá nhân.",
  "about.info.whatThisIsNot.item3":
    "Thông tin này mang tính giáo dục và có thể không áp dụng cho mọi tình huống.",

  "about.info.privacy.title": "Quyền riêng tư",
  "about.info.privacy.item1":
    "Không theo dõi, phân tích hoặc dịch vụ bên thứ ba.",
  "about.info.privacy.item2":
    "Không tài khoản, đăng nhập hoặc thu thập thông tin cá nhân.",
  "about.info.privacy.item3":
    "Chỉ lưu cài đặt trợ năng (như ngôn ngữ) trên thiết bị của bạn.",

  "resources.section.helpNow.title": "Nhận trợ giúp ngay",
  "resources.section.helpNow.helper":
    "Các tổ chức toàn quốc có thể hướng dẫn bạn đến sự trợ giúp.",
  "resources.section.legalOrgs.title":
    "Tìm trợ giúp pháp lý di trú (theo địa điểm)",
  "resources.section.legalOrgs.helper":
    "Danh bạ đáng tin cậy để tìm trợ giúp pháp lý có trình độ tại nơi bạn sống.",
  "resources.section.prep.title": "Chuẩn bị & tìm hiểu quyền của bạn",
  "resources.section.prep.helper":
    "Tài liệu giáo dục để hiểu và chuẩn bị cho quyền của bạn.",

  "notFound.title": "Không tìm thấy trang đó",
  "notFound.description": "Liên kết có thể đã cũ hoặc không đầy đủ.",
  "notFound.goHome": "Về trang chủ",
  "notFound.searchSituations": "Tìm tình huống",

  "lang.label": "Ngôn ngữ",

  "footer.educational": "Chỉ mang tính giáo dục.",
  "footer.notLegalAdvice": "Không phải tư vấn pháp lý.",
  "footer.lawsVary": "Luật pháp khác nhau tùy địa điểm.",
};

export type TranslationKey = keyof typeof en;

const translations: Record<SupportedLang, Record<TranslationKey, string>> = {
  en,
  es,
  zh,
  ko,
  vi,
};

export function t(lang: SupportedLang, key: TranslationKey): string {
  return translations[lang]?.[key] ?? translations.en[key] ?? key;
}
