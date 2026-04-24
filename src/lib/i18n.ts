export const LOCALES = ["en", "fr", "ar"] as const;
export type Locale = (typeof LOCALES)[number];

export function isLocale(value: string): value is Locale {
  return LOCALES.includes(value as Locale);
}

export function isRtlLocale(locale: Locale): boolean {
  return locale === "ar";
}

type SiteMessages = {
  languageLabel: string;
  skipToContent: string;
  nav: {
    about: string;
    solutions: string;
    blog: string;
    sectors: string;
    contact: string;
    demo: string;
  };
  auth: {
    viewQuizzes: string;
    takeQuiz: string;
    login: string;
    logout: string;
    requestDemo: string;
  };
  footer: {
    description: string;
    solutions: string;
    company: string;
    contact: string;
    overview: string;
    aboutUs: string;
    sectors: string;
    blog: string;
    rights: string;
    privacy: string;
    terms: string;
  };
  home: {
    hero: {
      badge: string;
      titleTop: string;
      titleAccent: string;
      titleBottom: string;
      description: string;
      explore: string;
      demo: string;
      trustA: string;
      trustB: string;
      trustC: string;
    };
    tools: {
      badge: string;
      title: string;
      description: string;
      learnMore: string;
      items: Array<{ name: string; description: string }>;
    };
    stats: {
      title: string;
      description: string;
      items: Array<{ label: string; description: string }>;
    };
    industries: {
      badge: string;
      title: string;
      description: string;
      viewAll: string;
      items: Array<{ name: string; description: string }>;
    };
    testimonials: {
      badge: string;
      title: string;
      description: string;
    };
    cta: {
      title: string;
      description: string;
      demo: string;
      explore: string;
    };
  };
  common: {
    loading: string;
    back: string;
    home: string;
    loginRequired: string;
  };
  quiz: {
    chooseTitle: string;
    chooseSubtitle: string;
    startQuiz: string;
    loadingQuiz: string;
    quizNotFound: string;
    progress: string;
    attemptsUsed: string;
    submitQuiz: string;
    submitting: string;
    requestAttempt: string;
    requesting: string;
    pendingRequest: string;
    results: string;
    saved: string;
    globalScore: string;
    attemptId: string;
    sectionBreakdown: string;
    backToQuizzes: string;
    viewQuizzes: string;
    adminTitle: string;
    adminSubtitle: string;
    seedQuizzes: string;
    refresh: string;
    retakeRequests: string;
    attempts: string;
    approve: string;
    reject: string;
    reviewed: string;
    downloadPdf: string;
    noAttempts: string;
    noRequests: string;
  };
  pages: {
    quiz: {
      badge: string;
      title: string;
      subtitle: string;
    };
    adminQuiz: {
      badge: string;
      title: string;
      subtitle: string;
    };
    login: {
      badge: string;
      title: string;
      subtitle: string;
      formTitle: string;
    };
    signup: {
      badge: string;
      title: string;
      subtitle: string;
      formTitle: string;
    };
    blog: {
      badge: string;
      title: string;
      subtitle: string;
      searchArticles: string;
      category: string;
      allCategories: string;
      applyFilters: string;
      noResults: string;
      backToBlog: string;
      comments: string;
      writeTitle: string;
      writeSubtitle: string;
    };
  };
};

const EN: SiteMessages = {
  languageLabel: "Language",
  skipToContent: "Skip to content",
  nav: {
    about: "About",
    solutions: "Solutions",
    blog: "Blog",
    sectors: "Sectors",
    contact: "Contact",
    demo: "Demo",
  },
  auth: {
    viewQuizzes: "View Quizzes",
    takeQuiz: "Take Quiz",
    login: "Login",
    logout: "Logout",
    requestDemo: "Request a Demo",
  },
  footer: {
    description:
      "Accelerating Industry 4.0 adoption with smart tools for automation, monitoring, and data-driven performance.",
    solutions: "Solutions",
    company: "Company",
    contact: "Contact",
    overview: "Overview",
    aboutUs: "About Us",
    sectors: "Sectors",
    blog: "Blog",
    rights: "All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
  home: {
    hero: {
      badge: "Powering the Future of Industry",
      titleTop: "Accelerate Your",
      titleAccent: "Industry 4.0",
      titleBottom: "Transformation",
      description:
        "Smart tools for automation, monitoring, and data-driven industrial performance. Connect your data, machines, and people on one unified platform.",
      explore: "Explore Solutions",
      demo: "Request a Demo",
      trustA: "120+ Factories Connected",
      trustB: "45+ Countries Served",
      trustC: "98% Client Satisfaction",
    },
    tools: {
      badge: "Our Platform",
      title: "Three Powerful Tools, One Platform",
      description:
        "Our integrated suite of Industry 4.0 solutions works together to digitize, monitor, and optimize your entire industrial ecosystem.",
      learnMore: "Learn more",
      items: [
        {
          name: "RIA 4.0 Repository",
          description:
            "Centralized data repository that connects all your industrial assets, processes, and documentation in one intelligent platform.",
        },
        {
          name: "RIA-4.0 TIM",
          description:
            "Total Industrial Monitoring system providing real-time visibility into your operations with predictive analytics and smart alerts.",
        },
        {
          name: "RIA 4.0 Scan",
          description:
            "Advanced industrial scanning solution for quality control, asset inspection, and automated compliance verification.",
        },
      ],
    },
    stats: {
      title: "Trusted by Industry Leaders",
      description:
        "Numbers that reflect our commitment to driving industrial transformation worldwide.",
      items: [
        {
          label: "Factories Connected",
          description: "Industrial sites running our platform",
        },
        { label: "Countries Served", description: "Global presence across continents" },
        {
          label: "Client Satisfaction",
          description: "Based on annual customer surveys",
        },
        {
          label: "Productivity Gain",
          description: "Average improvement after adoption",
        },
      ],
    },
    industries: {
      badge: "Industries We Serve",
      title: "Solutions for Every Sector",
      description:
        "Our platform adapts to the unique challenges and requirements of diverse industrial sectors around the globe.",
      viewAll: "View all sectors",
      items: [
        { name: "Manufacturing", description: "Smart production lines with real-time quality control" },
        { name: "Energy", description: "Predictive maintenance for power generation assets" },
        { name: "Logistics", description: "End-to-end supply chain visibility and optimization" },
        { name: "Healthcare", description: "Equipment monitoring and compliance automation" },
        { name: "Automotive", description: "Assembly line digitization and defect detection" },
        { name: "Agro-industry", description: "Precision agriculture and processing automation" },
      ],
    },
    testimonials: {
      badge: "Testimonials",
      title: "What Our Clients Say",
      description:
        "Hear from industry leaders who have transformed their operations with our platform.",
    },
    cta: {
      title: "Ready to Transform Your Operations?",
      description:
        "Join 120+ industrial leaders who have already accelerated their Industry 4.0 journey with RIA 4.0.",
      demo: "Request a Demo",
      explore: "Explore Solutions",
    },
  },
  common: {
    loading: "Loading...",
    back: "Back",
    home: "Home",
    loginRequired: "Please sign in to continue.",
  },
  quiz: {
    chooseTitle: "Choose Your Quiz",
    chooseSubtitle:
      "Select one of the VIC-360 quizzes to assess your industrial maturity.",
    startQuiz: "Start Quiz",
    loadingQuiz: "Loading quiz...",
    quizNotFound: "Quiz not found",
    progress: "Progress",
    attemptsUsed: "Attempts used",
    submitQuiz: "Submit Quiz",
    submitting: "Submitting...",
    requestAttempt: "Request another attempt",
    requesting: "Requesting...",
    pendingRequest: "Retake request pending review.",
    results: "Results",
    saved: "Your submission has been saved.",
    globalScore: "Global score",
    attemptId: "Attempt ID",
    sectionBreakdown: "Section breakdown",
    backToQuizzes: "Back to Quizzes",
    viewQuizzes: "View Quizzes",
    adminTitle: "Admin — Quizzes",
    adminSubtitle: "Seed VIC-360 quizzes and review submissions.",
    seedQuizzes: "Seed quizzes",
    refresh: "Refresh",
    retakeRequests: "Retake Requests",
    attempts: "Attempts",
    approve: "Approve",
    reject: "Reject",
    reviewed: "Reviewed",
    downloadPdf: "Download PDF",
    noAttempts: "No attempts yet.",
    noRequests: "No retake requests yet.",
  },
  pages: {
    quiz: {
      badge: "VIC-360",
      title: "Industrial Maturity Quizzes",
      subtitle:
        "Take one of the assessments to evaluate your current Industry 4.0 level.",
    },
    adminQuiz: {
      badge: "Administration",
      title: "Quiz Management",
      subtitle: "Review attempts and manage retake requests.",
    },
    login: {
      badge: "Authentication",
      title: "Welcome Back",
      subtitle: "Sign in to manage leads, tools, and platform data.",
      formTitle: "Sign In",
    },
    signup: {
      badge: "Authentication",
      title: "Create Your Account",
      subtitle: "Join RIA 4.0 to start managing leads and industrial tools.",
      formTitle: "Sign Up",
    },
    blog: {
      badge: "Insights",
      title: "Blog",
      subtitle:
        "Search articles and filter by topic: IoT, Digital, AI, Blockchain, Industry, and Big Data.",
      searchArticles: "Search articles",
      category: "Category",
      allCategories: "All categories",
      applyFilters: "Apply filters",
      noResults: "No articles match your search. Try another keyword or category.",
      backToBlog: "Back to blog",
      comments: "Comments",
      writeTitle: "Write an article",
      writeSubtitle:
        "Choose a category, add an excerpt, and write the body in Markdown or MDX.",
    },
  },
};

const FR: SiteMessages = {
  ...EN,
  languageLabel: "Langue",
  skipToContent: "Aller au contenu",
  nav: {
    about: "À propos",
    solutions: "Solutions",
    blog: "Blog",
    sectors: "Secteurs",
    contact: "Contact",
    demo: "Démo",
  },
  auth: {
    viewQuizzes: "Voir les quiz",
    takeQuiz: "Passer un quiz",
    login: "Connexion",
    logout: "Déconnexion",
    requestDemo: "Demander une démo",
  },
  footer: {
    ...EN.footer,
    description:
      "Accélérer l'adoption de l'Industrie 4.0 avec des outils intelligents d'automatisation, de suivi et de performance pilotée par la donnée.",
    solutions: "Solutions",
    company: "Entreprise",
    contact: "Contact",
    overview: "Vue d'ensemble",
    aboutUs: "À propos",
    sectors: "Secteurs",
    rights: "Tous droits réservés.",
    privacy: "Politique de confidentialité",
    terms: "Conditions d'utilisation",
  },
  home: {
    hero: {
      badge: "Propulser le futur de l'industrie",
      titleTop: "Accélérez votre",
      titleAccent: "Industrie 4.0",
      titleBottom: "Transformation",
      description:
        "Des outils intelligents pour l'automatisation, le monitoring et la performance industrielle orientée données. Connectez vos données, machines et équipes sur une plateforme unifiée.",
      explore: "Explorer les solutions",
      demo: "Demander une démo",
      trustA: "120+ usines connectées",
      trustB: "45+ pays servis",
      trustC: "98% de satisfaction client",
    },
    tools: {
      badge: "Notre plateforme",
      title: "Trois outils puissants, une seule plateforme",
      description:
        "Notre suite intégrée de solutions Industrie 4.0 numérise, surveille et optimise tout votre écosystème industriel.",
      learnMore: "En savoir plus",
      items: [
        {
          name: "RIA 4.0 Repository",
          description:
            "Référentiel centralisé connectant actifs industriels, processus et documentation sur une plateforme intelligente.",
        },
        {
          name: "RIA-4.0 TIM",
          description:
            "Système de monitoring industriel total offrant une visibilité temps réel avec analyses prédictives et alertes intelligentes.",
        },
        {
          name: "RIA 4.0 Scan",
          description:
            "Solution de scan industriel avancée pour le contrôle qualité, l'inspection des actifs et la conformité automatisée.",
        },
      ],
    },
    stats: {
      title: "Approuvé par les leaders industriels",
      description:
        "Des chiffres qui reflètent notre engagement pour la transformation industrielle à l'échelle mondiale.",
      items: [
        { label: "Usines connectées", description: "Sites industriels utilisant notre plateforme" },
        { label: "Pays servis", description: "Présence internationale multi-continents" },
        { label: "Satisfaction client", description: "Basé sur des enquêtes annuelles" },
        { label: "Gain de productivité", description: "Amélioration moyenne après adoption" },
      ],
    },
    industries: {
      badge: "Secteurs servis",
      title: "Des solutions pour chaque secteur",
      description:
        "Notre plateforme s'adapte aux défis et aux besoins de différents secteurs industriels.",
      viewAll: "Voir tous les secteurs",
      items: [
        { name: "Manufacturing", description: "Lignes de production intelligentes avec contrôle qualité en temps réel" },
        { name: "Energy", description: "Maintenance prédictive des actifs de production d'énergie" },
        { name: "Logistics", description: "Visibilité et optimisation de bout en bout de la chaîne logistique" },
        { name: "Healthcare", description: "Monitoring des équipements et automatisation de conformité" },
        { name: "Automotive", description: "Digitalisation des lignes d'assemblage et détection de défauts" },
        { name: "Agro-industry", description: "Agriculture de précision et automatisation des processus" },
      ],
    },
    testimonials: {
      badge: "Témoignages",
      title: "Ce que disent nos clients",
      description:
        "Découvrez les retours des leaders industriels ayant transformé leurs opérations avec notre plateforme.",
    },
    cta: {
      title: "Prêt à transformer vos opérations ?",
      description:
        "Rejoignez 120+ leaders industriels qui accélèrent déjà leur parcours Industrie 4.0 avec RIA 4.0.",
      demo: "Demander une démo",
      explore: "Explorer les solutions",
    },
  },
  common: {
    loading: "Chargement...",
    back: "Retour",
    home: "Accueil",
    loginRequired: "Veuillez vous connecter pour continuer.",
  },
  quiz: {
    ...EN.quiz,
    chooseTitle: "Choisissez votre quiz",
    chooseSubtitle:
      "Sélectionnez un des quiz VIC-360 pour évaluer votre maturité industrielle.",
    startQuiz: "Commencer le quiz",
    loadingQuiz: "Chargement du quiz...",
    quizNotFound: "Quiz introuvable",
    progress: "Progression",
    attemptsUsed: "Tentatives utilisées",
    submitQuiz: "Soumettre le quiz",
    submitting: "Soumission...",
    requestAttempt: "Demander une autre tentative",
    requesting: "Demande en cours...",
    pendingRequest: "Demande de nouvelle tentative en attente.",
    results: "Résultats",
    saved: "Votre soumission a été enregistrée.",
    globalScore: "Score global",
    sectionBreakdown: "Détail par section",
    backToQuizzes: "Retour aux quiz",
    adminTitle: "Admin — Quiz",
    adminSubtitle: "Initialisez les quiz VIC-360 et examinez les soumissions.",
    seedQuizzes: "Initialiser les quiz",
    retakeRequests: "Demandes de nouvelle tentative",
    attempts: "Tentatives",
    approve: "Approuver",
    reject: "Refuser",
    reviewed: "Traité",
    noAttempts: "Aucune tentative pour le moment.",
    noRequests: "Aucune demande pour le moment.",
  },
  pages: {
    ...EN.pages,
    quiz: {
      badge: "VIC-360",
      title: "Quiz de maturité industrielle",
      subtitle:
        "Passez une évaluation pour mesurer votre niveau actuel d'Industrie 4.0.",
    },
    adminQuiz: {
      badge: "Administration",
      title: "Gestion des quiz",
      subtitle: "Consultez les tentatives et gérez les nouvelles demandes.",
    },
    login: {
      badge: "Authentification",
      title: "Bon retour",
      subtitle: "Connectez-vous pour gérer vos leads, outils et données.",
      formTitle: "Connexion",
    },
    signup: {
      badge: "Authentification",
      title: "Créer votre compte",
      subtitle: "Rejoignez RIA 4.0 pour gérer vos leads et outils.",
      formTitle: "Inscription",
    },
    blog: {
      ...EN.pages.blog,
      badge: "Insights",
      title: "Blog",
      subtitle:
        "Recherchez des articles et filtrez par thème : IoT, Digital, IA, Blockchain, Industrie et Big Data.",
      searchArticles: "Rechercher des articles",
      category: "Catégorie",
      allCategories: "Toutes les catégories",
      applyFilters: "Appliquer les filtres",
      noResults:
        "Aucun article ne correspond à votre recherche. Essayez un autre mot-clé ou une autre catégorie.",
      backToBlog: "Retour au blog",
      comments: "Commentaires",
      writeTitle: "Rédiger un article",
      writeSubtitle:
        "Choisissez une catégorie, ajoutez un résumé et rédigez le contenu en Markdown ou MDX.",
    },
  },
};

const AR: SiteMessages = {
  ...EN,
  languageLabel: "اللغة",
  skipToContent: "تخطي إلى المحتوى",
  nav: {
    about: "من نحن",
    solutions: "الحلول",
    blog: "المدونة",
    sectors: "القطاعات",
    contact: "اتصل بنا",
    demo: "عرض توضيحي",
  },
  auth: {
    viewQuizzes: "عرض الاختبارات",
    takeQuiz: "ابدأ الاختبار",
    login: "تسجيل الدخول",
    logout: "تسجيل الخروج",
    requestDemo: "اطلب عرضًا توضيحيًا",
  },
  footer: {
    ...EN.footer,
    description:
      "تسريع تبني الصناعة 4.0 عبر أدوات ذكية للأتمتة والمراقبة وتحسين الأداء المبني على البيانات.",
    solutions: "الحلول",
    company: "الشركة",
    contact: "التواصل",
    overview: "نظرة عامة",
    aboutUs: "من نحن",
    sectors: "القطاعات",
    rights: "جميع الحقوق محفوظة.",
    privacy: "سياسة الخصوصية",
    terms: "شروط الخدمة",
  },
  home: {
    hero: {
      badge: "نُمكّن مستقبل الصناعة",
      titleTop: "سرّع",
      titleAccent: "التحول إلى الصناعة 4.0",
      titleBottom: "في مؤسستك",
      description:
        "أدوات ذكية للأتمتة والمراقبة والأداء الصناعي المعتمد على البيانات. اربط البيانات والآلات والفرق في منصة واحدة.",
      explore: "استكشف الحلول",
      demo: "اطلب عرضًا توضيحيًا",
      trustA: "أكثر من 120 مصنعًا متصلًا",
      trustB: "أكثر من 45 دولة",
      trustC: "98% رضا العملاء",
    },
    tools: {
      badge: "منصتنا",
      title: "ثلاث أدوات قوية في منصة واحدة",
      description:
        "مجموعة حلول متكاملة للصناعة 4.0 تعمل معًا لرقمنة منظومتك الصناعية ومراقبتها وتحسينها.",
      learnMore: "المزيد",
      items: [
        {
          name: "RIA 4.0 Repository",
          description:
            "مستودع بيانات مركزي يربط أصولك الصناعية وعملياتك ووثائقك في منصة ذكية واحدة.",
        },
        {
          name: "RIA-4.0 TIM",
          description:
            "نظام مراقبة صناعي شامل يوفر رؤية لحظية مع تحليلات تنبؤية وتنبيهات ذكية.",
        },
        {
          name: "RIA 4.0 Scan",
          description:
            "حل مسح صناعي متقدم لضبط الجودة وفحص الأصول والتحقق الآلي من الامتثال.",
        },
      ],
    },
    stats: {
      title: "موثوق من قادة الصناعة",
      description:
        "أرقام تعكس التزامنا بقيادة التحول الصناعي على مستوى العالم.",
      items: [
        { label: "مصانع متصلة", description: "مواقع صناعية تعمل على منصتنا" },
        { label: "دول مخدومة", description: "حضور عالمي عبر القارات" },
        { label: "رضا العملاء", description: "استنادًا إلى استطلاعات سنوية" },
        { label: "زيادة الإنتاجية", description: "تحسن متوسط بعد الاعتماد" },
      ],
    },
    industries: {
      badge: "القطاعات التي نخدمها",
      title: "حلول لكل قطاع",
      description:
        "منصتنا تتكيف مع تحديات ومتطلبات القطاعات الصناعية المختلفة.",
      viewAll: "عرض جميع القطاعات",
      items: [
        { name: "Manufacturing", description: "خطوط إنتاج ذكية مع مراقبة جودة لحظية" },
        { name: "Energy", description: "صيانة تنبؤية لأصول توليد الطاقة" },
        { name: "Logistics", description: "رؤية وتحسين شاملان لسلسلة الإمداد" },
        { name: "Healthcare", description: "مراقبة المعدات وأتمتة الامتثال" },
        { name: "Automotive", description: "رقمنة خطوط التجميع واكتشاف العيوب" },
        { name: "Agro-industry", description: "زراعة دقيقة وأتمتة عمليات التصنيع الغذائي" },
      ],
    },
    testimonials: {
      badge: "آراء العملاء",
      title: "ماذا يقول عملاؤنا",
      description: "استمع إلى قادة الصناعة الذين طوروا عملياتهم عبر منصتنا.",
    },
    cta: {
      title: "هل أنت جاهز لتحويل عملياتك؟",
      description:
        "انضم إلى أكثر من 120 جهة صناعية سرعت مسار الصناعة 4.0 مع RIA 4.0.",
      demo: "اطلب عرضًا توضيحيًا",
      explore: "استكشف الحلول",
    },
  },
  common: {
    loading: "جارٍ التحميل...",
    back: "رجوع",
    home: "الرئيسية",
    loginRequired: "يرجى تسجيل الدخول للمتابعة.",
  },
  quiz: {
    ...EN.quiz,
    chooseTitle: "اختر الاختبار",
    chooseSubtitle:
      "اختر أحد اختبارات VIC-360 لتقييم مستوى النضج الصناعي لديك.",
    startQuiz: "ابدأ الاختبار",
    loadingQuiz: "جارٍ تحميل الاختبار...",
    quizNotFound: "الاختبار غير موجود",
    progress: "التقدم",
    attemptsUsed: "المحاولات المستخدمة",
    submitQuiz: "إرسال الاختبار",
    submitting: "جارٍ الإرسال...",
    requestAttempt: "طلب محاولة إضافية",
    requesting: "جارٍ إرسال الطلب...",
    pendingRequest: "طلب المحاولة الإضافية قيد المراجعة.",
    results: "النتائج",
    saved: "تم حفظ إجاباتك بنجاح.",
    globalScore: "النتيجة العامة",
    attemptId: "معرف المحاولة",
    sectionBreakdown: "تفصيل الأقسام",
    backToQuizzes: "العودة إلى الاختبارات",
    viewQuizzes: "عرض الاختبارات",
    adminTitle: "الإدارة — الاختبارات",
    adminSubtitle: "تهيئة اختبارات VIC-360 ومراجعة الإجابات.",
    seedQuizzes: "تهيئة الاختبارات",
    refresh: "تحديث",
    retakeRequests: "طلبات إعادة المحاولة",
    attempts: "المحاولات",
    approve: "موافقة",
    reject: "رفض",
    reviewed: "تمت المراجعة",
    downloadPdf: "تنزيل PDF",
    noAttempts: "لا توجد محاولات بعد.",
    noRequests: "لا توجد طلبات بعد.",
  },
  pages: {
    ...EN.pages,
    quiz: {
      badge: "VIC-360",
      title: "اختبارات النضج الصناعي",
      subtitle: "ابدأ أحد التقييمات لقياس مستوى الصناعة 4.0 لديك.",
    },
    adminQuiz: {
      badge: "الإدارة",
      title: "إدارة الاختبارات",
      subtitle: "راجع المحاولات وأدر طلبات إعادة المحاولة.",
    },
    login: {
      badge: "المصادقة",
      title: "مرحبًا بعودتك",
      subtitle: "سجّل الدخول لإدارة العملاء والأدوات وبيانات المنصة.",
      formTitle: "تسجيل الدخول",
    },
    signup: {
      badge: "المصادقة",
      title: "أنشئ حسابك",
      subtitle: "انضم إلى RIA 4.0 لبدء إدارة العملاء والأدوات.",
      formTitle: "إنشاء حساب",
    },
    blog: {
      ...EN.pages.blog,
      badge: "المعرفة",
      title: "المدونة",
      subtitle:
        "ابحث في المقالات وفلتر حسب المواضيع: إنترنت الأشياء، الرقمنة، الذكاء الاصطناعي، البلوك تشين، الصناعة، والبيانات الضخمة.",
      searchArticles: "ابحث في المقالات",
      category: "الفئة",
      allCategories: "كل الفئات",
      applyFilters: "تطبيق الفلاتر",
      noResults: "لا توجد مقالات مطابقة. جرّب كلمة أخرى أو فئة مختلفة.",
      backToBlog: "العودة إلى المدونة",
      comments: "التعليقات",
      writeTitle: "اكتب مقالًا",
      writeSubtitle: "اختر فئة، أضف ملخصًا، ثم اكتب المحتوى بـ Markdown أو MDX.",
    },
  },
};

export function getMessages(locale: Locale): SiteMessages {
  if (locale === "fr") return FR;
  if (locale === "ar") return AR;
  return EN;
}
