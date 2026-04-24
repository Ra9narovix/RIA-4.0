import { prisma } from "@/lib/prisma";

type SeedChoice = { label: string; value: number };
type SeedQuestion = { prompt: string; choices: SeedChoice[] };
type SeedSection = {
  title: string;
  description?: string;
  weight?: number; // for COMPLETE_DIAGNOSTIC
  questions: SeedQuestion[];
};
type SeedQuiz = {
  slug: string;
  title: string;
  description: string;
  type: "PRE_DIAGNOSTIC" | "AUTO_EVALUATION" | "COMPLETE_DIAGNOSTIC";
  sections: SeedSection[];
};

const preDiagnostic: SeedQuiz = {
  slug: "vic360-pre-diagnostic",
  title: "Quiz de Pré-Diagnostic Industriel VIC-360",
  description:
    "Évaluer rapidement la maturité sur 6 dimensions clés et identifier les priorités d’amélioration.",
  type: "PRE_DIAGNOSTIC",
  sections: [
    {
      title: "Stratégie & Gouvernance",
      questions: [
        {
          prompt:
            "Votre entreprise dispose-t-elle d’une feuille de route formalisée pour la transformation digitale ?",
          choices: [
            { label: "Non", value: 1 },
            { label: "En cours d’élaboration", value: 2 },
            { label: "Oui, mais peu suivie", value: 3 },
            { label: "Oui, suivie régulièrement", value: 4 },
          ],
        },
        {
          prompt:
            "La direction générale est-elle personnellement impliquée dans les projets de transformation ?",
          choices: [
            { label: "Non", value: 1 },
            { label: "Occasionnellement", value: 2 },
            { label: "Oui, partiellement", value: 3 },
            { label: "Oui, activement et régulièrement", value: 4 },
          ],
        },
      ],
    },
    {
      title: "Excellence Opérationnelle & Lean",
      questions: [
        {
          prompt:
            "Avez-vous mis en place des outils de management visuel (tableaux de bord, indicateurs en atelier) ?",
          choices: [
            { label: "Non", value: 1 },
            { label: "Sur quelques postes", value: 2 },
            { label: "Oui, généralisés", value: 3 },
            { label: "Oui, avec revues quotidiennes", value: 4 },
          ],
        },
        {
          prompt: "Mesurez-vous le TRS (Taux de Rendement Synthétique) ou l’OEE ?",
          choices: [
            { label: "Non", value: 1 },
            { label: "Sur certaines lignes", value: 2 },
            { label: "Oui, sur la majorité des équipements", value: 3 },
            { label: "Oui, avec analyse des pertes", value: 4 },
          ],
        },
      ],
    },
    {
      title: "Digitalisation & Industrie 4.0",
      questions: [
        {
          prompt:
            "Quel pourcentage de vos équipements est connecté (IoT, capteurs, automatisation) ?",
          choices: [
            { label: "< 10%", value: 1 },
            { label: "10–30%", value: 2 },
            { label: "30–60%", value: 3 },
            { label: "> 60%", value: 4 },
          ],
        },
        {
          prompt:
            "Utilisez-vous un MES (Manufacturing Execution System) ou un outil de supervision temps réel ?",
          choices: [
            { label: "Non", value: 1 },
            { label: "Partiellement", value: 2 },
            { label: "Oui, sur plusieurs lignes", value: 3 },
            { label: "Oui, totalement intégré", value: 4 },
          ],
        },
      ],
    },
    {
      title: "Durabilité & Performance Environnementale",
      questions: [
        {
          prompt:
            "Avez-vous réalisé un audit énergétique au cours des 3 dernières années ?",
          choices: [
            { label: "Non", value: 1 },
            { label: "Oui, mais sans plan d’action", value: 2 },
            { label: "Oui, avec plan d’action partiel", value: 3 },
            { label: "Oui, avec suivi régulier", value: 4 },
          ],
        },
        {
          prompt:
            "Mesurez-vous votre empreinte carbone ou vos déchets par unité produite ?",
          choices: [
            { label: "Non", value: 1 },
            { label: "Oui, globalement", value: 2 },
            { label: "Oui, avec objectifs de réduction", value: 3 },
            { label: "Oui, intégré au pilotage", value: 4 },
          ],
        },
      ],
    },
    {
      title: "Capital Humain & Compétences",
      questions: [
        {
          prompt:
            "Avez-vous un plan de formation dédié aux compétences digitales (IoT, IA, data) ?",
          choices: [
            { label: "Non", value: 1 },
            { label: "À la demande", value: 2 },
            { label: "Oui, structuré", value: 3 },
            { label: "Oui, avec certifications", value: 4 },
          ],
        },
        {
          prompt:
            "Les opérateurs participent-ils régulièrement à des ateliers d’amélioration continue ?",
          choices: [
            { label: "Rarement", value: 1 },
            { label: "Occasionnellement", value: 2 },
            { label: "Oui, mensuellement", value: 3 },
            { label: "Oui, avec reconnaissance des idées", value: 4 },
          ],
        },
      ],
    },
    {
      title: "Écosystème & Innovation",
      questions: [
        {
          prompt:
            "Collaborez-vous avec des centres techniques, universités ou clusters ?",
          choices: [
            { label: "Non", value: 1 },
            { label: "Rarement", value: 2 },
            { label: "Oui, ponctuellement", value: 3 },
            { label: "Oui, partenariats actifs", value: 4 },
          ],
        },
        {
          prompt:
            "Avez-vous déjà bénéficié de subventions pour l’innovation ou la digitalisation ?",
          choices: [
            { label: "Non", value: 1 },
            { label: "Une fois", value: 2 },
            { label: "Plusieurs fois", value: 3 },
            { label: "Oui, régulièrement", value: 4 },
          ],
        },
      ],
    },
  ],
};

const autoEvaluation: SeedQuiz = {
  slug: "vic360-auto-evaluation",
  title: "Quiz d'Auto-Évaluation VIC-360",
  description:
    "Évaluer rapidement la maturité sur 6 dimensions clés et identifier vos priorités d'amélioration.",
  type: "AUTO_EVALUATION",
  sections: [
    {
      title: "Stratégie & Leadership 4.0",
      questions: [
        {
          prompt:
            "Votre entreprise dispose-t-elle d’une feuille de route écrite pour sa transformation numérique ?",
          choices: [
            { label: "a) Non, pas encore", value: 1 },
            { label: "b) En discussion, mais non formalisée", value: 2 },
            { label: "c) Oui, un document existe mais peu détaillé", value: 3 },
            { label: "d) Oui, avec des objectifs chiffrés et un plan d’action", value: 4 },
            { label: "e) Oui, intégrée à la stratégie globale et régulièrement mise à jour", value: 5 },
          ],
        },
        {
          prompt:
            "La direction est-elle personnellement engagée dans la transformation digitale ?",
          choices: [
            { label: "a) Pas vraiment, c’est plutôt un sujet opérationnel", value: 1 },
            { label: "b) Oui, elle soutient verbalement", value: 2 },
            { label: "c) Oui, elle participe à certaines réunions", value: 3 },
            { label: "d) Oui, elle pilote activement des projets", value: 4 },
            { label: "e) Oui, elle porte une vision claire et alloue des budgets dédiés", value: 5 },
          ],
        },
      ],
    },
    {
      title: "Excellence Opérationnelle & Lean Digital",
      questions: [
        {
          prompt:
            "Utilisez-vous des outils de management visuel (tableaux de bord, indicateurs en temps réel) ?",
          choices: [
            { label: "a) Non", value: 1 },
            { label: "b) Oui, mais de manière ponctuelle", value: 2 },
            { label: "c) Oui, dans certains ateliers", value: 3 },
            { label: "d) Oui, généralisés et régulièrement mis à jour", value: 4 },
            { label: "e) Oui, intégrés aux outils digitaux et accessibles à tous", value: 5 },
          ],
        },
        {
          prompt: "Avez-vous cartographié vos flux de valeur (Value Stream Mapping) ?",
          choices: [
            { label: "a) Non", value: 1 },
            { label: "b) Oui, une fois il y a plusieurs années", value: 2 },
            { label: "c) Oui, partiellement", value: 3 },
            { label: "d) Oui, régulièrement mis à jour", value: 4 },
            { label: "e) Oui, et nous l’utilisons pour piloter l’amélioration continue", value: 5 },
          ],
        },
      ],
    },
    {
      title: "Digitalisation & Technologies 4.0",
      questions: [
        {
          prompt:
            "Quelle part de vos équipements est connectée (IoT, capteurs, automatisation) ?",
          choices: [
            { label: "a) < 10%", value: 1 },
            { label: "b) 10–30%", value: 2 },
            { label: "c) 30–50%", value: 3 },
            { label: "d) 50–80%", value: 4 },
            { label: "e) > 80%", value: 5 },
          ],
        },
        {
          prompt:
            "Utilisez-vous un système MES (Manufacturing Execution System) ou un tableau de bord temps réel ?",
          choices: [
            { label: "a) Non", value: 1 },
            { label: "b) Oui, mais limité à quelques indicateurs", value: 2 },
            { label: "c) Oui, couvrant la majorité des lignes", value: 3 },
            { label: "d) Oui, intégré à l’ERP et aux autres systèmes", value: 4 },
            { label: "e) Oui, avec analytics prédictif et alertes automatisées", value: 5 },
          ],
        },
      ],
    },
    {
      title: "Durabilité & Économie Circulaire",
      questions: [
        {
          prompt: "Mesurez-vous votre consommation énergétique et vos émissions CO₂ ?",
          choices: [
            { label: "a) Non", value: 1 },
            { label: "b) Oui, de manière globale", value: 2 },
            { label: "c) Oui, par atelier/équipement", value: 3 },
            { label: "d) Oui, avec objectifs de réduction", value: 4 },
            { label: "e) Oui, et nous avons un plan de décarbonation sur 5–10 ans", value: 5 },
          ],
        },
        {
          prompt:
            "Avez-vous mis en place des démarches d’écoconception ou d’économie circulaire ?",
          choices: [
            { label: "a) Non", value: 1 },
            { label: "b) Oui, ponctuellement", value: 2 },
            { label: "c) Oui, sur certains produits/procédés", value: 3 },
            { label: "d) Oui, intégrées à notre stratégie produit", value: 4 },
            { label: "e) Oui, c’est un pilier de notre offre et de notre image", value: 5 },
          ],
        },
      ],
    },
    {
      title: "Capital Humain & Culture d’Innovation",
      questions: [
        {
          prompt:
            "Disposez-vous d’un plan de formation dédié aux compétences 4.0 (IoT, IA, data, robotique) ?",
          choices: [
            { label: "a) Non", value: 1 },
            { label: "b) Oui, à la demande", value: 2 },
            { label: "c) Oui, mais limité à quelques métiers", value: 3 },
            { label: "d) Oui, structuré et régulier", value: 4 },
            { label: "e) Oui, avec certifications et parcours personnalisés", value: 5 },
          ],
        },
        {
          prompt:
            "Les collaborateurs sont-ils incités à proposer des idées d’amélioration ?",
          choices: [
            { label: "a) Rarement", value: 1 },
            { label: "b) Oui, mais peu formalisé", value: 2 },
            { label: "c) Oui, via des boîtes à idées", value: 3 },
            { label: "d) Oui, avec un processus de validation et de récompense", value: 4 },
            { label: "e) Oui, et certaines idées sont intégrées à la stratégie innovation", value: 5 },
          ],
        },
      ],
    },
    {
      title: "Écosystème & Partenariats",
      questions: [
        {
          prompt:
            "Collaborez-vous avec des centres de R&D, des universités ou des clusters ?",
          choices: [
            { label: "a) Non", value: 1 },
            { label: "b) Oui, occasionnellement", value: 2 },
            { label: "c) Oui, sur quelques projets", value: 3 },
            { label: "d) Oui, de manière structurée", value: 4 },
            { label: "e) Oui, nous co-développons des solutions innovantes", value: 5 },
          ],
        },
        {
          prompt:
            "Connaissez-vous et utilisez-vous les dispositifs d’aide nationaux (subventions, accompagnements) ?",
          choices: [
            { label: "a) Non", value: 1 },
            { label: "b) Oui, mais nous n’avons pas encore candidaté", value: 2 },
            { label: "c) Oui, nous avons bénéficié de quelques aides", value: 3 },
            { label: "d) Oui, nous avons un responsable dédié", value: 4 },
            { label: "e) Oui, nous sommes acteurs dans les réseaux d’innovation", value: 5 },
          ],
        },
      ],
    },
  ],
};

const completeDiagnostic: SeedQuiz = {
  slug: "vic360-complete-diagnostic",
  title: "Quiz Complet de Diagnostic Industriel VIC-360",
  description:
    "Questionnaire complet couvrant les 6 dimensions de la transformation industrielle (VIC-360) avec score pondéré.",
  type: "COMPLETE_DIAGNOSTIC",
  sections: [
    {
      title: "Stratégie & Leadership 4.0",
      weight: 0.2,
      questions: [
        {
          prompt: "Quelle est la formalisation de votre vision Industrie 4.0 ?",
          choices: [
            { label: "Aucune vision formalisée", value: 1 },
            { label: "Vision discutée mais non écrite", value: 2 },
            { label: "Document écrit sans feuille de route détaillée", value: 3 },
            { label: "Vision et feuille de route formelles avec objectifs", value: 4 },
            { label: "Vision intégrée à la stratégie globale, régulièrement mise à jour", value: 5 },
          ],
        },
        {
          prompt: "Quel est l'engagement de la direction dans la transformation digitale ?",
          choices: [
            { label: "Pas d'implication visible", value: 1 },
            { label: "Soutien verbal sans action concrète", value: 2 },
            { label: "Participation à quelques réunions", value: 3 },
            { label: "Pilotage actif avec allocation de budget", value: 4 },
            { label: "Leadership fort, communication régulière, suivi personnel", value: 5 },
          ],
        },
        {
          prompt: "Comment la transformation est-elle financée ?",
          choices: [
            { label: "Aucun budget spécifique", value: 1 },
            { label: "Budget ponctuel selon les besoins", value: 2 },
            { label: "Ligne budgétaire identifiée mais limitée", value: 3 },
            { label: "Budget dédié annuel", value: 4 },
            { label: "Budget stratégique pluriannuel avec mécanismes de révision", value: 5 },
          ],
        },
        {
          prompt: "Comment mesurez-vous le ROI des projets de transformation ?",
          choices: [
            { label: "Pas de mesure systématique", value: 1 },
            { label: "Évaluation qualitative seulement", value: 2 },
            { label: "Mesure sur quelques projets pilotes", value: 3 },
            { label: "Système de mesure sur tous les projets", value: 4 },
            { label: "Tableau de bord complet intégré au pilotage stratégique", value: 5 },
          ],
        },
        {
          prompt:
            "Quelle est votre connaissance des dispositifs nationaux (Plan d'Accélération Industrielle, etc.) ?",
          choices: [
            { label: "Pas de connaissance", value: 1 },
            { label: "Connaissance limitée", value: 2 },
            { label: "Connaissance mais pas d'utilisation", value: 3 },
            { label: "Déjà bénéficié de certains dispositifs", value: 4 },
            { label: "Stratégie active d'accès aux aides et subventions", value: 5 },
          ],
        },
      ],
    },
    {
      title: "Excellence Opérationnelle & Lean Digital",
      weight: 0.25,
      questions: [
        {
          prompt: "Quel est le niveau de déploiement du management visuel ?",
          choices: [
            { label: "Aucun tableau de bord visuel", value: 1 },
            { label: "Quelques tableaux dans certains ateliers", value: 2 },
            { label: "Tableaux généralisés mais peu mis à jour", value: 3 },
            { label: "Système visuel complet avec revues régulières", value: 4 },
            { label: "Management visuel digitalisé et en temps réel", value: 5 },
          ],
        },
        {
          prompt: "Quelle est la maturité de votre approche Lean ?",
          choices: [
            { label: "Aucune démarche Lean structurée", value: 1 },
            { label: "Implantation des 5S seulement", value: 2 },
            { label: "Outils Lean déployés (5S, Kaizen, VSM)", value: 3 },
            { label: "Démarche Lean intégrée avec indicateurs", value: 4 },
            { label: "Culture Lean mature, amélioration continue autonome", value: 5 },
          ],
        },
        {
          prompt: "Comment mesurez-vous la performance opérationnelle ?",
          choices: [
            { label: "Indicateurs financiers seulement", value: 1 },
            { label: "Quelques indicateurs opérationnels (TRS, qualité)", value: 2 },
            { label: "Tableau de bord complet mais manuel", value: 3 },
            { label: "Tableau de bord digitalisé avec suivi régulier", value: 4 },
            { label: "Système de pilotage prédictif intégré", value: 5 },
          ],
        },
        {
          prompt: "Quel est votre niveau de traçabilité produit ?",
          choices: [
            { label: "Traçabilité papier ou inexistante", value: 1 },
            { label: "Traçabilité partielle par lots", value: 2 },
            { label: "Traçabilité complète mais manuelle", value: 3 },
            { label: "Traçabilité numérique par lots", value: 4 },
            { label: "Traçabilité unitaire en temps réel (RFID, code-barres)", value: 5 },
          ],
        },
        {
          prompt: "Comment gérez-vous les flux de production ?",
          choices: [
            { label: "Production poussée sans optimisation", value: 1 },
            { label: "Quelques outils de planification basiques", value: 2 },
            { label: "Système MRP/ERP pour la planification", value: 3 },
            { label: "Flux tiré (Kanban) sur certaines lignes", value: 4 },
            { label: "Système de pilotage en flux tiré intégré", value: 5 },
          ],
        },
      ],
    },
    {
      title: "Digitalisation & Technologies 4.0",
      weight: 0.25,
      questions: [
        {
          prompt: "Quelle est la connectivité de vos équipements ?",
          choices: [
            { label: "Aucun équipement connecté", value: 1 },
            { label: "< 20% des équipements connectés", value: 2 },
            { label: "20-50% des équipements connectés", value: 3 },
            { label: "50-80% des équipements connectés", value: 4 },
            { label: "> 80% des équipements connectés avec intégration", value: 5 },
          ],
        },
        {
          prompt: "Comment collectez-vous et utilisez-vous les données de production ?",
          choices: [
            { label: "Collecte manuelle occasionnelle", value: 1 },
            { label: "Collecte manuelle régulière", value: 2 },
            { label: "Collecte automatique partielle", value: 3 },
            { label: "Collecte automatique avec visualisation", value: 4 },
            { label: "Big Data et analytics pour l'optimisation", value: 5 },
          ],
        },
        {
          prompt: "Quel est votre niveau d'automatisation ?",
          choices: [
            { label: "Processus manuels", value: 1 },
            { label: "Automatisation ponctuelle", value: 2 },
            { label: "Automatisation sur lignes spécifiques", value: 3 },
            { label: "Automatisation intégrée", value: 4 },
            { label: "Usine hautement automatisée avec cobots", value: 5 },
          ],
        },
        {
          prompt: "Comment gérez-vous la maintenance ?",
          choices: [
            { label: "Maintenance corrective seulement", value: 1 },
            { label: "Maintenance préventive basique", value: 2 },
            { label: "GMAO avec planning de maintenance", value: 3 },
            { label: "Maintenance prédictive sur certains équipements", value: 4 },
            { label: "Maintenance prédictive généralisée avec IoT", value: 5 },
          ],
        },
        {
          prompt: "Quel est votre niveau de cybersécurité industrielle ?",
          choices: [
            { label: "Aucune mesure spécifique", value: 1 },
            { label: "Mesures de base (antivirus, pare-feu)", value: 2 },
            { label: "Politique de sécurité formelle", value: 3 },
            { label: "Séparation réseaux IT/OT, authentification forte", value: 4 },
            { label: "Programme de sécurité avancé avec audits réguliers", value: 5 },
          ],
        },
      ],
    },
    {
      title: "Durabilité & Économie Circulaire",
      weight: 0.15,
      questions: [
        {
          prompt: "Comment mesurez-vous votre performance environnementale ?",
          choices: [
            { label: "Pas de mesure", value: 1 },
            { label: "Mesure de la consommation énergétique globale", value: 2 },
            { label: "Mesure multi-critères (énergie, eau, déchets)", value: 3 },
            { label: "Tableau de bord environnemental avec objectifs", value: 4 },
            { label: "Système de management environnemental certifié (ISO 14001)", value: 5 },
          ],
        },
        {
          prompt: "Quelle est votre approche d'efficacité énergétique ?",
          choices: [
            { label: "Aucune action spécifique", value: 1 },
            { label: "Actions ponctuelles d'économie", value: 2 },
            { label: "Audit énergétique réalisé", value: 3 },
            { label: "Plan d'action énergétique en cours", value: 4 },
            { label: "Système de management de l'énergie certifié (ISO 50001)", value: 5 },
          ],
        },
        {
          prompt: "Comment gérez-vous vos déchets ?",
          choices: [
            { label: "Élimination sans tri", value: 1 },
            { label: "Tri sélectif basique", value: 2 },
            { label: "Programme de valorisation partielle", value: 3 },
            { label: "Programme ambitieux de réduction et valorisation", value: 4 },
            { label: "Approche \"zéro déchet\" avec économie circulaire", value: 5 },
          ],
        },
        {
          prompt: "Quelle est votre démarche d'écoconception ?",
          choices: [
            { label: "Pas de considération environnementale", value: 1 },
            { label: "Respect des réglementations", value: 2 },
            { label: "Intégration de certains critères environnementaux", value: 3 },
            { label: "Démarche structurée d'écoconception", value: 4 },
            { label: "Innovation produit basée sur l'économie circulaire", value: 5 },
          ],
        },
        {
          prompt: "Comment réduisez-vous votre empreinte carbone ?",
          choices: [
            { label: "Pas de mesure ni d'action", value: 1 },
            { label: "Mesure partielle des émissions", value: 2 },
            { label: "Plan de réduction en cours", value: 3 },
            { label: "Programme structuré avec objectifs chiffrés", value: 4 },
            { label: "Stratégie de décarbonation à long terme", value: 5 },
          ],
        },
      ],
    },
    {
      title: "Capital Humain & Culture d'Innovation",
      weight: 0.1,
      questions: [
        {
          prompt: "Comment développez-vous les compétences 4.0 ?",
          choices: [
            { label: "Pas de formation spécifique", value: 1 },
            { label: "Formations ponctuelles à la demande", value: 2 },
            { label: "Plan de formation identifié", value: 3 },
            { label: "Programme structuré de montée en compétences", value: 4 },
            { label: "Université d'entreprise et certifications", value: 5 },
          ],
        },
        {
          prompt: "Comment encouragez-vous l'innovation ?",
          choices: [
            { label: "Pas de processus formalisé", value: 1 },
            { label: "Boîte à idées informelle", value: 2 },
            { label: "Processus de gestion des idées", value: 3 },
            { label: "Programme d'innovation avec budget", value: 4 },
            { label: "Culture d'innovation forte, temps dédié, reconnaissance", value: 5 },
          ],
        },
        {
          prompt: "Quelle est l'implication des opérateurs dans l'amélioration ?",
          choices: [
            { label: "Peu ou pas d'implication", value: 1 },
            { label: "Consultation occasionnelle", value: 2 },
            { label: "Participation à des groupes de travail", value: 3 },
            { label: "Système de suggestions actif", value: 4 },
            { label: "Autonomie dans la résolution de problèmes", value: 5 },
          ],
        },
        {
          prompt: "Comment gérez-vous la sécurité au travail ?",
          choices: [
            { label: "Réactive (après incident)", value: 1 },
            { label: "Mesures de base (EPI, consignes)", value: 2 },
            { label: "Programme de prévention structuré", value: 3 },
            { label: "Culture sécurité proactive", value: 4 },
            { label: "Excellence sécurité, objectif \"zéro accident\"", value: 5 },
          ],
        },
        {
          prompt: "Quelle est votre politique de formation ?",
          choices: [
            { label: "Pas de plan de formation", value: 1 },
            { label: "Formations obligatoires seulement", value: 2 },
            { label: "Plan de formation annuel", value: 3 },
            { label: "Développement des compétences stratégiques", value: 4 },
            { label: "Parcours personnalisés et évolution de carrière", value: 5 },
          ],
        },
      ],
    },
    {
      title: "Écosystème & Partenariats",
      weight: 0.05,
      questions: [
        {
          prompt: "Comment collaborez-vous avec l'écosystème d'innovation ?",
          choices: [
            { label: "Pas de collaboration", value: 1 },
            { label: "Relations informelles", value: 2 },
            { label: "Partenariats ponctuels", value: 3 },
            { label: "Réseau structuré de partenaires", value: 4 },
            { label: "Co-développement stratégique avec écosystème", value: 5 },
          ],
        },
        {
          prompt: "Comment gérez-vous la relation avec vos fournisseurs ?",
          choices: [
            { label: "Relation transactionnelle", value: 1 },
            { label: "Sélection sur critères prix/délai", value: 2 },
            { label: "Démarche qualité avec fournisseurs", value: 3 },
            { label: "Partenariats stratégiques", value: 4 },
            { label: "Intégration et collaboration innovation", value: 5 },
          ],
        },
        {
          prompt: "Participez-vous à des clusters ou réseaux professionnels ?",
          choices: [
            { label: "Non", value: 1 },
            { label: "Adhésion sans participation active", value: 2 },
            { label: "Participation occasionnelle", value: 3 },
            { label: "Participation active", value: 4 },
            { label: "Leadership dans les réseaux professionnels", value: 5 },
          ],
        },
        {
          prompt: "Comment accédez-vous aux financements innovation ?",
          choices: [
            { label: "Pas de démarche", value: 1 },
            { label: "Connaissance limitée des dispositifs", value: 2 },
            { label: "A déjà obtenu des subventions", value: 3 },
            { label: "Stratégie active de recherche de financements", value: 4 },
            { label: "Montage de projets collaboratifs innovants", value: 5 },
          ],
        },
        {
          prompt: "Quelle est votre relation avec les clients dans l'innovation ?",
          choices: [
            { label: "Relation commerciale traditionnelle", value: 1 },
            { label: "Écoute des besoins clients", value: 2 },
            { label: "Implication clients dans le développement", value: 3 },
            { label: "Co-création avec clients stratégiques", value: 4 },
            { label: "Écosystème client intégré à la R&D", value: 5 },
          ],
        },
      ],
    },
  ],
};

const quizzesToSeed: SeedQuiz[] = [preDiagnostic, autoEvaluation, completeDiagnostic];

async function upsertQuiz(seed: SeedQuiz) {
  return prisma.$transaction(async (tx) => {
    const quiz = await tx.quiz.upsert({
      where: { slug: seed.slug },
      update: {
        title: seed.title,
        description: seed.description,
        type: seed.type,
        isActive: true,
      },
      create: {
        slug: seed.slug,
        title: seed.title,
        description: seed.description,
        type: seed.type,
        isActive: true,
      },
    });

    const attemptCount = await tx.quizAttempt.count({ where: { quizId: quiz.id } });
    if (attemptCount > 0) {
      return { quiz, skipped: true, reason: "Quiz has attempts; skipping reseed" as const };
    }

    await tx.quizSection.deleteMany({ where: { quizId: quiz.id } });

    for (let sIdx = 0; sIdx < seed.sections.length; sIdx++) {
      const sectionSeed = seed.sections[sIdx];
      const section = await tx.quizSection.create({
        data: {
          quizId: quiz.id,
          title: sectionSeed.title,
          description: sectionSeed.description,
          order: sIdx + 1,
          weight: sectionSeed.weight ?? null,
        },
      });

      for (let qIdx = 0; qIdx < sectionSeed.questions.length; qIdx++) {
        const qSeed = sectionSeed.questions[qIdx];
        const question = await tx.quizQuestion.create({
          data: {
            sectionId: section.id,
            prompt: qSeed.prompt,
            order: qIdx + 1,
          },
        });

        for (let cIdx = 0; cIdx < qSeed.choices.length; cIdx++) {
          const cSeed = qSeed.choices[cIdx];
          await tx.quizChoice.create({
            data: {
              questionId: question.id,
              label: cSeed.label,
              value: cSeed.value,
              order: cIdx + 1,
            },
          });
        }
      }
    }

    return { quiz, skipped: false as const };
  });
}

export async function seedQuizzes() {
  const results = [];
  for (const q of quizzesToSeed) {
    // eslint-disable-next-line no-await-in-loop
    results.push(await upsertQuiz(q));
  }
  return results;
}

export async function ensureQuizzesSeeded() {
  const count = await prisma.quiz.count();
  if (count > 0) return { seeded: false };
  await seedQuizzes();
  return { seeded: true };
}

