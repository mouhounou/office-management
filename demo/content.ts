/**
 * Contenus FICTIFS du mode démo : formations, articles, offres et réglages.
 * Rien ici n'est servi en production (voir demo/README.md).
 */

const DAY = 24 * 60 * 60 * 1000;
export const daysAgo = (n: number) => new Date(Date.now() - n * DAY).toISOString();
export const inDays = (n: number) => daysAgo(-n);

type Course = {
  title: string;
  slug: string;
  category: string;
  duration: string;
  level: string;
  price: string;
  certifying?: boolean;
  published?: boolean;
  description: string;
  program: string[];
};

export const COURSES: Course[] = [
  {
    title: "Assistant(e) RH et paie sur Sage 100",
    slug: "assistant-rh-paie-sage",
    category: "Ressources Humaines & Administration",
    duration: "3 mois",
    level: "Bac à Bac+2",
    price: "250 000 FCFA",
    certifying: true,
    description:
      "Devenez opérationnel sur l'administration du personnel, de l'embauche au solde de tout compte. La formation alterne cours en petits groupes et exercices sur des dossiers d'entreprise reconstitués.",
    program: [
      "Dossier du personnel et registre obligatoire",
      "Contrats, avenants et périodes d'essai",
      "Paramétrage de Sage Paie & RH",
      "Bulletins de paie et déclarations sociales",
      "Suivi des congés et des absences",
      "Projet final : la paie complète d'une PME",
    ],
  },
  {
    title: "Secrétariat et assistanat de direction",
    slug: "secretariat-assistanat-direction",
    category: "Ressources Humaines & Administration",
    duration: "10 semaines",
    level: "Bac",
    price: "180 000 FCFA",
    description:
      "Organisez l'agenda, les réunions et les courriers d'une direction, avec les bons réflexes de confidentialité et de priorisation.",
    program: [
      "Accueil physique et téléphonique",
      "Courriers et comptes rendus",
      "Gestion d'agenda et de déplacements",
      "Classement et archivage numérique",
    ],
  },
  {
    title: "Techniques de recrutement",
    slug: "techniques-de-recrutement",
    category: "Ressources Humaines & Administration",
    duration: "5 jours",
    level: "Professionnels RH",
    price: "120 000 FCFA",
    description:
      "De la fiche de poste à l'intégration : structurez vos recrutements et menez des entretiens équitables et utiles.",
    program: [
      "Définir le besoin et le profil",
      "Rédiger et diffuser une annonce",
      "Grille d'entretien structuré",
      "Prise de références et décision",
      "Plan d'intégration sur 90 jours",
    ],
  },
  {
    title: "Comptabilité générale sur Sage 100",
    slug: "comptabilite-generale-sage",
    category: "Comptabilité & Gestion",
    duration: "4 mois",
    level: "Bac et plus",
    price: "300 000 FCFA",
    certifying: true,
    description:
      "Tenez la comptabilité d'une entreprise au référentiel OHADA, de la saisie quotidienne jusqu'aux états financiers.",
    program: [
      "Plan comptable et principes OHADA",
      "Saisie des achats, ventes et banques",
      "Rapprochement bancaire et lettrage",
      "TVA et déclarations courantes",
      "Travaux d'inventaire",
      "Édition des états financiers",
    ],
  },
  {
    title: "Fiscalité d'entreprise",
    slug: "fiscalite-entreprise",
    category: "Comptabilité & Gestion",
    duration: "6 jours",
    level: "Comptables et gestionnaires",
    price: "150 000 FCFA",
    description:
      "Comprenez les principaux impôts de l'entreprise et sécurisez vos déclarations grâce à un calendrier fiscal clair.",
    program: ["Panorama des impôts", "Calendrier déclaratif", "Cas pratiques", "Préparer un contrôle fiscal"],
  },
  {
    title: "Gestion budgétaire et tableaux de bord",
    slug: "gestion-budgetaire-tableaux-de-bord",
    category: "Comptabilité & Gestion",
    duration: "4 semaines",
    level: "Responsables de service",
    price: "160 000 FCFA",
    description: "Construisez un budget réaliste, suivez les écarts et présentez-les simplement à votre direction.",
    program: ["Construire le budget", "Suivre les écarts", "Choisir ses indicateurs", "Présenter les résultats"],
  },
  {
    title: "Excel, de débutant à avancé",
    slug: "excel-debutant-avance",
    category: "Informatique & Bureautique",
    duration: "6 semaines",
    level: "Tous niveaux",
    price: "100 000 FCFA",
    certifying: true,
    description:
      "Des premières formules aux tableaux croisés dynamiques : une progression par la pratique, sur des fichiers proches de ceux du bureau.",
    program: [
      "Prise en main et mise en forme",
      "Formules et références",
      "RECHERCHEX, SI et fonctions de date",
      "Tableaux croisés dynamiques",
      "Graphiques et mise en page",
      "Premières macros",
    ],
  },
  {
    title: "Power BI : analyser et présenter ses données",
    slug: "power-bi-analyser-presenter",
    category: "Informatique & Bureautique",
    duration: "5 jours",
    level: "Bonne pratique d'Excel",
    price: "175 000 FCFA",
    description: "Reliez vos sources, modélisez vos données et partagez des rapports interactifs lisibles par tous.",
    program: ["Connexion aux sources", "Modèle de données", "Mesures DAX essentielles", "Rapports interactifs"],
  },
  {
    title: "Bureautique complète",
    slug: "bureautique-complete",
    category: "Informatique & Bureautique",
    duration: "2 mois",
    level: "Débutant",
    price: "90 000 FCFA",
    description: "Word, Excel, PowerPoint et messagerie : les bases solides attendues dans tous les métiers de bureau.",
    program: ["Windows et fichiers", "Word", "Excel", "PowerPoint", "Messagerie professionnelle"],
  },
  {
    title: "Techniques de vente et négociation",
    slug: "techniques-vente-negociation",
    category: "Commerce & Marketing",
    duration: "4 jours",
    level: "Commerciaux",
    price: "110 000 FCFA",
    description: "Préparez vos rendez-vous, traitez les objections et concluez sans brader vos prix.",
    program: ["Préparer l'entretien", "Découvrir le besoin", "Traiter les objections", "Négocier et conclure"],
  },
  {
    title: "Community management",
    slug: "community-management",
    category: "Commerce & Marketing",
    duration: "6 semaines",
    level: "Tous niveaux",
    price: "130 000 FCFA",
    description: "Animez les réseaux d'une marque avec une ligne éditoriale, un calendrier et des visuels cohérents.",
    program: ["Ligne éditoriale", "Calendrier de publication", "Création de visuels", "Modération", "Mesurer les résultats"],
  },
  {
    title: "Gestion des stocks et approvisionnements",
    slug: "gestion-stocks-approvisionnements",
    category: "Logistique & Transit",
    duration: "2 mois",
    level: "Bac",
    price: "200 000 FCFA",
    certifying: true,
    description: "Fiabilisez vos inventaires, évitez les ruptures et dimensionnez vos commandes au plus juste.",
    program: ["Réception et rangement", "Inventaires tournants", "Seuils et stock de sécurité", "Suivi des fournisseurs"],
  },
  {
    title: "Procédures douanières et transit",
    slug: "procedures-douanieres-transit",
    category: "Logistique & Transit",
    duration: "8 semaines",
    level: "Bac+2",
    price: "220 000 FCFA",
    description: "Suivez une marchandise du port à l'entrepôt : documents, régimes douaniers et incoterms.",
    program: ["Incoterms", "Documents d'expédition", "Régimes douaniers", "Dédouanement pas à pas"],
  },
  {
    title: "Superviseur QHSE",
    slug: "superviseur-qhse",
    category: "QHSE & Industrie",
    duration: "3 mois",
    level: "Bac+2 technique",
    price: "350 000 FCFA",
    certifying: true,
    description:
      "Pilotez la prévention sur site : évaluation des risques, causeries sécurité, enquêtes et indicateurs.",
    program: [
      "Bases réglementaires et normes ISO",
      "Évaluation des risques",
      "Permis de travail et consignation",
      "Causeries et sensibilisation",
      "Enquête après incident",
      "Tableau de bord QHSE",
    ],
  },
  {
    title: "Sécurité au travail : les gestes essentiels",
    slug: "securite-travail-gestes-essentiels",
    category: "QHSE & Industrie",
    duration: "2 jours",
    level: "Tous publics",
    price: "50 000 FCFA",
    description: "Une session courte et concrète pour repérer les dangers et adopter les bons réflexes au quotidien.",
    program: ["Repérer les dangers", "Équipements de protection", "Gestes et postures", "Conduite à tenir en cas d'accident"],
  },
  {
    title: "Anglais professionnel",
    slug: "anglais-professionnel",
    category: "Langues & Communication",
    duration: "3 mois",
    level: "A2 à B2",
    price: "150 000 FCFA",
    description: "Réunions, emails et entretiens : gagnez en aisance grâce à des mises en situation chaque semaine.",
    program: ["Se présenter", "Emails et téléphone", "Participer à une réunion", "Entretien en anglais"],
  },
  {
    title: "Prise de parole en public",
    slug: "prise-de-parole-en-public",
    category: "Langues & Communication",
    duration: "3 jours",
    level: "Tous niveaux",
    price: "85 000 FCFA",
    description: "Gérez votre trac, structurez votre message et captez l'attention, filmé et conseillé par le formateur.",
    program: ["Voix et respiration", "Structurer son message", "Répondre aux questions", "Passage filmé"],
  },
  {
    title: "Outils numériques et IA au bureau",
    slug: "outils-numeriques-ia-bureau",
    category: "Digital & Innovation",
    duration: "3 jours",
    level: "Tous métiers",
    price: "95 000 FCFA",
    description: "Gagnez du temps sur la rédaction, les synthèses et l'organisation, sans exposer vos données sensibles.",
    program: ["Panorama des outils", "Rédiger de bonnes consignes", "Confidentialité", "Automatiser une tâche"],
  },
  {
    title: "Créer et gérer sa petite entreprise",
    slug: "creer-gerer-petite-entreprise",
    category: "Entrepreneuriat",
    duration: "5 semaines",
    level: "Porteurs de projet",
    price: "140 000 FCFA",
    description: "Passez de l'idée au plan d'affaires, avec un accompagnement individuel sur votre propre projet.",
    program: ["Valider son idée", "Plan d'affaires", "Formalités", "Trouver ses premiers clients", "Suivre sa trésorerie"],
  },
  {
    title: "Maintenance électrique industrielle",
    slug: "maintenance-electrique-industrielle",
    category: "Formations Techniques",
    duration: "4 mois",
    level: "CAP / BEP électricité",
    price: "380 000 FCFA",
    certifying: true,
    description: "Diagnostiquez et dépannez des installations industrielles en atelier, dans le respect des consignes.",
    program: ["Lecture de schémas", "Appareils de mesure", "Moteurs et démarreurs", "Consignation", "Dépannage en atelier"],
  },
  {
    title: "Gestion de projet (brouillon)",
    slug: "gestion-de-projet",
    category: "Formations Techniques",
    duration: "4 jours",
    level: "Chefs d'équipe",
    price: "À définir",
    published: false,
    description: "Fiche en cours de rédaction, visible uniquement dans le back-office.",
    program: ["Cadrage", "Planification", "Suivi"],
  },
];

type Article = { title: string; slug: string; category: string; readTime: string; excerpt: string; content: string; published?: boolean };

const body = (intro: string, first: string, points: string[], second: string, end: string) =>
  `${intro}\n\n## ${first}\n\n${points.map((p) => `- ${p}`).join("\n")}\n\n## ${second}\n\n${end}`;

export const ARTICLES: Article[] = [
  {
    title: "Entretien d'embauche : les dix minutes qui comptent",
    slug: "entretien-dix-minutes-qui-comptent",
    category: "Conseils candidats",
    readTime: "6 min",
    excerpt: "Le début d'un entretien donne le ton. Voici comment le préparer sans réciter un texte appris par cœur.",
    content: `Un entretien commence avant la première question. L'accueil, la façon de se présenter et la clarté des premiers mots installent une impression que la suite viendra confirmer ou corriger.

## Se présenter en deux minutes

Choisissez trois informations utiles au poste, et reliez-les entre elles. Inutile de reprendre tout votre CV : le recruteur l'a sous les yeux.

- Ce que vous faites aujourd'hui
- Une réalisation dont vous êtes fier
- Ce qui vous attire dans ce poste

## Écouter autant que parler

Prenez le temps de comprendre la question avant d'y répondre. Reformuler est un signe de sérieux, pas d'hésitation.

## Préparer ses propres questions

Demandez à quoi ressemblera votre premier mois, avec qui vous travaillerez et comment votre réussite sera évaluée. Vous aussi, vous choisissez votre employeur.

## Après l'entretien

Un court message de remerciement, envoyé le lendemain, suffit. Rappelez en une phrase ce qui vous motive et restez disponible pour la suite.`,
  },
  {
    title: "Ce que les PME attendent d'un service RH",
    slug: "attentes-pme-service-rh",
    category: "Tendances",
    readTime: "5 min",
    excerpt: "Moins de paperasse, plus de proximité : le rôle des ressources humaines change dans les petites structures.",
    content: body(
      "Dans une PME, la fonction RH est souvent portée par une seule personne, parfois à temps partiel. Il faut donc choisir ses priorités.",
      "Les trois chantiers utiles",
      ["Des contrats à jour", "Une paie sans erreur", "Un entretien annuel simple"],
      "Commencer petit",
      "Un tableau de suivi partagé et un rendez-vous mensuel avec la direction règlent déjà beaucoup de situations.",
    ),
  },
  {
    title: "Manager une équipe pour la première fois",
    slug: "manager-equipe-premiere-fois",
    category: "Management",
    readTime: "7 min",
    excerpt: "Passer de collègue à responsable demande de nouveaux réflexes. Conseils pour réussir vos cent premiers jours.",
    content: body(
      "Le plus difficile n'est pas de distribuer le travail, mais de trouver la bonne distance.",
      "Vos premières semaines",
      ["Rencontrer chacun individuellement", "Clarifier les priorités", "Tenir un point d'équipe court et régulier"],
      "Apprendre à déléguer",
      "Confiez un résultat à atteindre plutôt qu'une liste de tâches, puis convenez d'un point d'étape.",
    ),
  },
  {
    title: "Plan de formation : par où commencer ?",
    slug: "plan-formation-par-ou-commencer",
    category: "Formation",
    readTime: "5 min",
    excerpt: "Recenser les besoins, choisir, mesurer : une méthode simple pour un plan de formation utile.",
    content: body(
      "Un bon plan de formation part du travail réel, pas d'un catalogue.",
      "La méthode en quatre étapes",
      ["Observer les difficultés", "Classer les besoins", "Choisir le bon format", "Mesurer trois mois plus tard"],
      "Impliquer les responsables",
      "Ce sont eux qui donneront l'occasion de mettre en pratique ce qui a été appris.",
    ),
  },
  {
    title: "Cinq réflexes de sécurité sur un chantier",
    slug: "cinq-reflexes-securite-chantier",
    category: "QHSE",
    readTime: "4 min",
    excerpt: "Des gestes simples, répétés chaque matin, qui évitent la majorité des accidents courants.",
    content: body(
      "La sécurité se joue dans les habitudes plus que dans les affiches.",
      "Chaque matin",
      ["Vérifier son équipement", "Regarder la zone de travail", "Signaler les anomalies", "Baliser", "Prévoir l'évacuation"],
      "En parler ensemble",
      "Cinq minutes de causerie avant de commencer valent mieux qu'un long rapport après un incident.",
    ),
  },
  {
    title: "Externaliser la paie : bonne ou mauvaise idée ?",
    slug: "externaliser-la-paie",
    category: "Externalisation",
    readTime: "6 min",
    excerpt: "Les avantages, les limites et les questions à poser avant de confier vos bulletins à un prestataire.",
    content: body(
      "Externaliser libère du temps, à condition de garder la maîtrise des informations transmises.",
      "Avant de signer",
      ["Qui répond aux salariés ?", "Quel est le calendrier mensuel ?", "Comment récupérer vos données ?"],
      "Garder un référent",
      "Une personne interne doit rester capable de relire et d'expliquer un bulletin.",
    ),
  },
  {
    title: "Rédiger une annonce qui attire les bons profils",
    slug: "rediger-annonce-bons-profils",
    category: "Recrutement",
    readTime: "4 min",
    excerpt: "Un titre clair, des missions concrètes et un vrai salaire : l'annonce est votre première impression.",
    content: body(
      "Une annonce vague attire beaucoup de candidatures, mais rarement les bonnes.",
      "Les informations indispensables",
      ["Le lieu et les horaires", "Les missions principales", "Les critères vraiment obligatoires"],
      "Relire avec un œil extérieur",
      "Faites lire l'annonce à quelqu'un du métier : il repérera tout de suite ce qui manque.",
    ),
  },
  {
    title: "Entretien annuel : en faire un moment utile",
    slug: "entretien-annuel-moment-utile",
    category: "Conseils RH",
    readTime: "5 min",
    excerpt: "Préparation, écoute et suivi : trois clés pour que l'entretien annuel ne soit plus une formalité.",
    content: body(
      "L'entretien annuel est rarement attendu avec impatience. Il peut pourtant devenir un vrai temps d'échange.",
      "Préparer des deux côtés",
      ["Les réussites de l'année", "Les difficultés rencontrées", "Les envies d'évolution"],
      "Tenir ses engagements",
      "Notez deux ou trois décisions et relisez-les ensemble au bout de six mois.",
    ),
  },
  {
    title: "Reprendre ses études en travaillant",
    slug: "reprendre-etudes-en-travaillant",
    category: "Formation",
    readTime: "5 min",
    excerpt: "Cours du soir, rythme et financement : comment tenir sur la durée sans s'épuiser.",
    content: body(
      "Se former en travaillant demande surtout de l'organisation et un entourage prévenu.",
      "S'organiser",
      ["Bloquer deux créneaux fixes", "Prévenir son employeur", "Réviser en petits groupes"],
      "Avancer par étapes",
      "Un module validé vaut mieux que quatre commencés.",
    ),
  },
  {
    title: "Préparer le salon de l'emploi (brouillon)",
    slug: "preparer-salon-emploi",
    category: "Conseils candidats",
    readTime: "3 min",
    excerpt: "Article en cours de rédaction, visible uniquement dans le back-office.",
    content: "Article en cours de rédaction.",
    published: false,
  },
];

export const OFFERS = [
  { title: "Assistant(e) ressources humaines", contractType: "stage", location: "Pointe-Noire", sector: "Ressources humaines", duration: "6 mois", description: "Vous appuyez l'équipe sur les recrutements, le suivi administratif du personnel et l'organisation des sessions de formation.", requirements: "Bac+2 ou Bac+3 en RH ou gestion, bonne maîtrise d'Excel, sens de la discrétion.", expiresAt: inDays(35), published: true, createdAt: daysAgo(2) },
  { title: "Technicien(ne) de maintenance industrielle", contractType: "cdd", location: "Pointe-Noire", sector: "Industrie", duration: "12 mois", description: "Pour un client du secteur portuaire, vous assurez la maintenance préventive et corrective des équipements de manutention.", requirements: "BTS maintenance, trois ans d'expérience, habilitations électriques à jour.", expiresAt: inDays(21), published: true, createdAt: daysAgo(5) },
  { title: "Comptable confirmé(e)", contractType: "cdi", location: "Brazzaville", sector: "Comptabilité", duration: "Temps plein", description: "Vous tenez la comptabilité générale d'une PME de distribution et préparez les déclarations mensuelles.", requirements: "Cinq ans d'expérience, référentiel OHADA, pratique de Sage 100.", expiresAt: inDays(28), published: true, createdAt: daysAgo(8) },
  { title: "Agent logistique", contractType: "interim", location: "Pointe-Noire", sector: "Logistique", duration: "3 mois", description: "Réception, rangement et préparation des commandes au sein d'un entrepôt de 2 000 m².", requirements: "Première expérience en entrepôt, CACES apprécié.", expiresAt: inDays(12), published: true, createdAt: daysAgo(11) },
  { title: "Apprenti(e) développeur web", contractType: "alternance", location: "Pointe-Noire", sector: "Digital", duration: "12 mois", description: "Vous participez à l'évolution des outils internes, accompagné par un développeur expérimenté.", requirements: "Formation en informatique en cours, curiosité et rigueur.", expiresAt: inDays(50), published: true, createdAt: daysAgo(14) },
  { title: "Formateur(trice) bureautique", contractType: "consultance", location: "Dolisie", sector: "Formation", duration: "Selon sessions", description: "Animation de modules Excel et Word auprès de groupes de dix à quinze apprenants.", requirements: "Expérience confirmée en animation de formation.", expiresAt: null, published: false, createdAt: daysAgo(3) },
];

export const SETTINGS: Record<string, Record<string, string>> = {
  contact: {
    email: "contact@demo.example",
    phone: "06 000 00 00",
    whatsapp: "+242060000000",
    address: "12 avenue de la Démo, Pointe-Noire, Congo",
    hours: "Lun – Ven : 8h – 17h",
  },
  legal: { rccm: "CG-DEMO-0000", niu: "P0000000000000", approval: "Nº 000 (démo)" },
  social: { facebook: "https://facebook.example", instagram: "https://instagram.example", tiktok: "https://tiktok.example", linkedin: "" },
  ceo: { displayName: "", displayTitle: "", signatureUrl: "" },
};
