import type { Locale } from "@/lib/i18n";

export type PageSeoKey =
  | "home"
  | "about"
  | "solutions"
  | "contact"
  | "demo"
  | "sectors"
  | "blog"
  | "blogWrite"
  | "login"
  | "signup"
  | "quiz"
  | "adminQuizzes"
  | "solutionsRiaTim"
  | "solutionsRiaScan"
  | "solutionsRiaRepository";

type Entry = {
  path: string;
  en: { title: string; description: string };
  fr: { title: string; description: string };
  ar: { title: string; description: string };
};

export const PAGE_SEO: Record<PageSeoKey, Entry> = {
  home: {
    path: "/",
    en: {
      title: "RIA 4.0 – Smart Industrial Solutions",
      description:
        "Accelerating Industry 4.0 adoption with smart tools for automation, monitoring, and data-driven industrial performance.",
    },
    fr: {
      title: "RIA 4.0 – Solutions industrielles intelligentes",
      description:
        "Accélérer l’adoption de l’Industrie 4.0 grâce à des outils intelligents pour l’automatisation, la supervision et la performance industrielle.",
    },
    ar: {
      title: "RIA 4.0 – حلول صناعية ذكية",
      description:
        "تسريع اعتماد الصناعة 4.0 بأدوات ذكية للأتمتة والمراقبة والأداء الصناعي المبني على البيانات.",
    },
  },
  about: {
    path: "/about",
    en: {
      title: "About Us",
      description:
        "Learn about RIA 4.0 – our mission to accelerate Industry 4.0 adoption, our team, and our values.",
    },
    fr: {
      title: "À propos",
      description:
        "Découvrez RIA 4.0 : notre mission, notre équipe et nos valeurs pour accélérer l’Industrie 4.0.",
    },
    ar: {
      title: "من نحن",
      description:
        "تعرّف على RIA 4.0: مهمتنا وفريقنا وقيمنا لتسريع اعتماد الصناعة 4.0.",
    },
  },
  solutions: {
    path: "/solutions",
    en: {
      title: "Solutions",
      description:
        "Discover RIA 4.0's suite of Industry 4.0 solutions: RIA 4.0 Repository, RIA-4.0 TIM, and RIA 4.0 Scan.",
    },
    fr: {
      title: "Solutions",
      description:
        "Découvrez la gamme RIA 4.0 pour l’Industrie 4.0 : Repository, TIM et Scan.",
    },
    ar: {
      title: "الحلول",
      description:
        "استكشف مجموعة RIA 4.0 للصناعة 4.0: المستودع، TIM، والمسح.",
    },
  },
  contact: {
    path: "/contact",
    en: {
      title: "Contact",
      description:
        "Get in touch with RIA 4.0. Request a demo, ask questions, or explore partnership opportunities.",
    },
    fr: {
      title: "Contact",
      description:
        "Contactez RIA 4.0 : demande de démo, questions ou partenariats.",
    },
    ar: {
      title: "اتصل بنا",
      description:
        "تواصل مع RIA 4.0: طلب عرض، أسئلة، أو فرص شراكة.",
    },
  },
  demo: {
    path: "/demo",
    en: {
      title: "Request a Demo",
      description:
        "Schedule a personalized demo of RIA 4.0. See our Industry 4.0 platform in action with a live walkthrough.",
    },
    fr: {
      title: "Demander une démo",
      description:
        "Planifiez une démo personnalisée de RIA 4.0 et découvrez la plateforme en direct.",
    },
    ar: {
      title: "طلب عرض توضيحي",
      description:
        "احجز عرضاً مخصصاً لمنصة RIA 4.0 والصناعة 4.0.",
    },
  },
  sectors: {
    path: "/sectors",
    en: {
      title: "Industrial Sectors",
      description:
        "Discover how RIA 4.0 serves diverse industrial sectors with tailored Industry 4.0 solutions.",
    },
    fr: {
      title: "Secteurs industriels",
      description:
        "Découvrez comment RIA 4.0 accompagne les secteurs industriels avec des solutions adaptées.",
    },
    ar: {
      title: "القطاعات الصناعية",
      description:
        "اكتشف كيف تخدم RIA 4.0 القطاعات الصناعية بحلول مخصصة.",
    },
  },
  blog: {
    path: "/blog",
    en: {
      title: "Blog",
      description:
        "Articles on IoT, digital transformation, AI, blockchain, industry, and big data for Industry 4.0.",
    },
    fr: {
      title: "Blog",
      description:
        "Articles sur l’IoT, la transformation numérique, l’IA et l’Industrie 4.0.",
    },
    ar: {
      title: "المدونة",
      description:
        "مقالات عن إنترنت الأشياء والتحول الرقمي والذكاء الاصطناعي والصناعة 4.0.",
    },
  },
  blogWrite: {
    path: "/blog/write",
    en: {
      title: "Write article",
      description: "Publish a blog article with a category (users and admins).",
    },
    fr: {
      title: "Rédiger un article",
      description:
        "Publiez un article de blog avec une catégorie (utilisateurs et administrateurs).",
    },
    ar: {
      title: "كتابة مقال",
      description: "نشر مقال في المدونة مع تصنيف (للمستخدمين والمسؤولين).",
    },
  },
  login: {
    path: "/login",
    en: {
      title: "Login",
      description: "Sign in to access your RIA 4.0 account.",
    },
    fr: {
      title: "Connexion",
      description: "Connectez-vous pour accéder à votre compte RIA 4.0.",
    },
    ar: {
      title: "تسجيل الدخول",
      description: "سجّل الدخول للوصول إلى حسابك في RIA 4.0.",
    },
  },
  signup: {
    path: "/signup",
    en: {
      title: "Sign Up",
      description: "Create your RIA 4.0 account.",
    },
    fr: {
      title: "Inscription",
      description: "Créez votre compte RIA 4.0.",
    },
    ar: {
      title: "إنشاء حساب",
      description: "أنشئ حسابك في RIA 4.0.",
    },
  },
  quiz: {
    path: "/quiz",
    en: {
      title: "Quiz",
      description: "Choose and take a VIC-360 quiz.",
    },
    fr: {
      title: "Quiz",
      description: "Choisissez et passez un quiz VIC-360.",
    },
    ar: {
      title: "الاختبار",
      description: "اختر وأكمل اختبار VIC-360.",
    },
  },
  adminQuizzes: {
    path: "/admin/quizzes",
    en: {
      title: "Admin — Quizzes",
      description: "Seed quizzes and view quiz attempts (admin).",
    },
    fr: {
      title: "Admin — Quiz",
      description: "Initialiser les quiz et consulter les tentatives (admin).",
    },
    ar: {
      title: "الإدارة — الاختبارات",
      description: "تهيئة الاختبارات وعرض المحاولات (مسؤول).",
    },
  },
  solutionsRiaTim: {
    path: "/solutions/ria-tim",
    en: {
      title: "RIA-4.0 TIM",
      description:
        "Total Industrial Monitoring — real-time visibility into your operations with predictive analytics, smart alerts, and customizable dashboards.",
    },
    fr: {
      title: "RIA-4.0 TIM",
      description:
        "Surveillance industrielle totale : visibilité en temps réel, analyses prédictives et tableaux de bord.",
    },
    ar: {
      title: "RIA-4.0 TIM",
      description:
        "المراقبة الصناعية الشاملة: رؤية فورية وتحليلات تنبؤية وتنبيهات ذكية.",
    },
  },
  solutionsRiaScan: {
    path: "/solutions/ria-scan",
    en: {
      title: "RIA 4.0 Scan",
      description:
        "Advanced industrial scanning solution for quality control, asset inspection, and automated compliance verification.",
    },
    fr: {
      title: "RIA 4.0 Scan",
      description:
        "Solution de scan industriel avancé pour le contrôle qualité et la conformité.",
    },
    ar: {
      title: "RIA 4.0 Scan",
      description:
        "مسح صناعي متقدم لمراقبة الجودة وفحص الأصول والامتثال.",
    },
  },
  solutionsRiaRepository: {
    path: "/solutions/ria-repository",
    en: {
      title: "RIA 4.0 Repository",
      description:
        "Centralized industrial data repository that connects all your assets, processes, and documentation in one intelligent platform.",
    },
    fr: {
      title: "RIA 4.0 Repository",
      description:
        "Référentiel de données industrielles centralisé pour unifier actifs, processus et documentation.",
    },
    ar: {
      title: "RIA 4.0 Repository",
      description:
        "مستودع بيانات صناعي مركزي يربط الأصول والعمليات والوثائق في منصة واحدة.",
    },
  },
};

export function getPageSeoCopy(key: PageSeoKey, locale: Locale) {
  const entry = PAGE_SEO[key];
  return entry[locale];
}

export function openGraphLocale(locale: Locale): string {
  if (locale === "fr") return "fr_FR";
  if (locale === "ar") return "ar_MA";
  return "en_US";
}
