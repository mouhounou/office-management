import { ARTICLES, COURSES, OFFERS, SETTINGS, daysAgo, inDays } from "./content";

/**
 * Personnes et dossiers FICTIFS du mode démo. Les adresses sont en
 * `demo.example` (domaine réservé) et les numéros en 000 : aucun ne joint
 * quelqu'un de réel. Tout est déterministe, seules les dates suivent le jour.
 */

export type Rec = Record<string, any> & { id: string };

const mail = (name: string) =>
  `${name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z]+/g, ".")}@demo.example`;
const phone = (i: number) => `+242 06 000 ${String(10 + (i % 90))} ${String(10 + ((i * 7) % 90))}`;
const pick = <T,>(list: T[], i: number) => list[i % list.length];

/** Dépôts plus denses récemment qu'il y a deux mois, comme une vraie activité. */
const spread = (i: number, step = 1.7) => daysAgo(0.15 + i * step + (i % 3) * 0.4);

const NAMES = [
  "Prisca Loubaki", "Junior Bakala", "Naomi Tchibinda", "Merveille Bouanga", "Christian Moukoko", "Grâce Nkodia",
  "Divine Makaya", "Rodrigue Tati", "Patrick Ibara", "Clarisse Mavoungou", "Arnaud Goma", "Sandra Pambou",
  "Yannick Mboumba", "Estelle Kimbembe", "Fabrice Loemba", "Ornella Massamba", "Dieudonné Ngoma", "Carine Bemba",
  "Landry Samba", "Mireille Poaty", "Hervé Malonga", "Nadège Batchi", "Cédric Mouanda", "Solange Itoua",
];

const COMPANY_ROWS: [string, string, string, string][] = [
  ["Littoral Marine Démo", "Maritime", "Pointe-Noire", "50-100 salariés"],
  ["Sud Logistique Démo", "Logistique", "Pointe-Noire", "10-50 salariés"],
  ["Bâtir Ensemble Démo", "BTP", "Brazzaville", "100-250 salariés"],
  ["Ateliers du Mayombe Démo", "Industrie", "Dolisie", "10-50 salariés"],
  ["Pharmacie des Palmiers Démo", "Santé", "Pointe-Noire", "Moins de 10 salariés"],
  ["Transit Horizon Démo", "Transit", "Pointe-Noire", "10-50 salariés"],
  ["Hôtel du Lagon Démo", "Hôtellerie", "Pointe-Noire", "50-100 salariés"],
  ["Énergies du Plateau Démo", "Énergie", "Brazzaville", "100-250 salariés"],
  ["Marché Vert Démo", "Commerce", "Oyo", "10-50 salariés"],
  ["École des Rives Démo", "Éducation", "Brazzaville", "10-50 salariés"],
  ["Télécom Kouilou Démo", "Télécoms", "Pointe-Noire", "50-100 salariés"],
  ["Coopérative Niari Démo", "Agriculture", "Nkayi", "Moins de 10 salariés"],
];

const SIMPLE = ["new", "new", "in_review", "in_progress", "completed", "new", "completed", "cancelled"];
const APPLICATION = ["submitted", "reviewed", "shortlisted", "submitted", "accepted", "rejected", "placed"];

export const STAFF: Rec[] = [
  { id: "user-1", fullName: "Aurélie Démo", email: "superadmin@demo.example", role: "admin", active: true, avatarUrl: null, lastLoginAt: daysAgo(0.02), createdAt: daysAgo(400) },
  { id: "user-2", fullName: "Blaise Éditeur", email: "editeur@demo.example", role: "editor", active: true, avatarUrl: null, lastLoginAt: daysAgo(0.3), createdAt: daysAgo(310) },
  { id: "user-3", fullName: "Chantal Lectrice", email: "lecteur@demo.example", role: "viewer", active: true, avatarUrl: null, lastLoginAt: daysAgo(4), createdAt: daysAgo(180) },
  { id: "user-4", fullName: "Désiré Mpassi", email: "desire@demo.example", role: "editor", active: true, avatarUrl: null, lastLoginAt: daysAgo(1.2), createdAt: daysAgo(140) },
  { id: "user-5", fullName: "Évelyne Ndinga", email: "evelyne@demo.example", role: "editor", active: false, avatarUrl: null, lastLoginAt: null, createdAt: daysAgo(90) },
];

const staffRef = (id: string) => {
  const user = STAFF.find((u) => u.id === id)!;
  return { id: user.id, fullName: user.fullName, email: user.email };
};

const BUSINESS: { type: string; title: string; description: string; budget: string; details: Record<string, string> }[] = [
  { type: "recrutement", title: "Recruter quatre techniciens de maintenance", description: "Nous cherchons quatre techniciens pour notre base de Pointe-Noire, disponibles sous deux mois. Une expérience en milieu portuaire serait un plus.", budget: "8 000 000 FCFA", details: { nombreDePostes: "4", typeDeContrat: "CDD 12 mois" } },
  { type: "formation", title: "Former douze collaborateurs à Excel avancé", description: "Tableaux croisés dynamiques et macros simples pour le service exploitation, sur site et en deux groupes.", budget: "3 500 000 FCFA", details: { participants: "12", lieu: "Dans nos locaux" } },
  { type: "audit_rh", title: "Audit RH et mise en conformité des contrats", description: "Audit complet de la fonction RH : contrats, registre du personnel et procédures disciplinaires.", budget: "À définir", details: { effectif: "140 salariés" } },
  { type: "autre", title: "Mise à disposition de deux assistantes", description: "Deux assistantes administratives pour six mois, avec possibilité de recrutement à l'issue de la mission.", budget: "6 000 000 FCFA", details: { duree: "6 mois" } },
  { type: "formation", title: "Sensibilisation HSE des équipes terrain", description: "Trois demi-journées de sensibilisation pour les équipes de chantier, avec exercices pratiques.", budget: "2 200 000 FCFA", details: { participants: "35" } },
  { type: "recrutement", title: "Recruter un responsable logistique", description: "Poste clé à pourvoir rapidement, avec encadrement d'une équipe de huit personnes.", budget: "4 000 000 FCFA", details: { nombreDePostes: "1", typeDeContrat: "CDI" } },
];

const POLES = ["Formation professionnelle", "Mise à disposition de personnel", "Prestations techniques", "Conseil RH", "Services additionnels", "Excel & SAGE 100 i7"];
const TRAININGS = ["Assistant Comptable", "Excel Avancé", "QHSE", "Logistique", "Gestion des Ressources Humaines", "Anglais Professionnel", "SAGE 100 i7", "Secrétariat Bureautique"];
const QUOTE_TEXTS = [
  "Nous souhaitons former six agents à la comptabilité. Merci de nous adresser une proposition détaillée.",
  "Accompagnement pour refondre notre grille salariale et nos fiches de poste, environ quarante salariés concernés.",
  "Besoin de trois agents d'accueil pour un événement de deux semaines en centre-ville.",
  "Installation et prise en main de Sage pour la gestion de nos stocks sur deux points de vente.",
];
const SUBJECTS = ["Horaires des cours du soir", "Demande de partenariat", "Attestation de formation", "Tarif pour un groupe"];
const REASONS = ["Orientation formation", "Projet de recrutement", "Conseil RH", "Inscription"];

export type Db = ReturnType<typeof buildDb>;

export function buildDb(images: { name: string; url: string }[] = []) {
  const formations: Rec[] = COURSES.map((c, i) => ({
    id: `formation-${i + 1}`, certifying: false, published: true, imageUrl: null, order: i, ...c, createdAt: daysAgo(120 - i), updatedAt: daysAgo(10),
  }));

  const posts: Rec[] = ARTICLES.map((a, i) => {
    const published = a.published ?? true;
    const at = daysAgo(3 + i * 9);
    return { id: `post-${i + 1}`, imageUrl: null, ...a, featured: i === 0, published, publishedAt: published ? at : null, author: staffRef(pick(["user-1", "user-2"], i)), createdAt: at, updatedAt: at };
  });

  const offers: Rec[] = OFFERS.map((o, i) => ({ id: `offer-${i + 1}`, ...o, updatedAt: o.createdAt }));

  const members: Rec[] = [
    { id: "member-1", fullName: "Fanny Candidate", email: "candidat@demo.example", accountType: "candidat", phone: "+242 06 000 11 11", companyName: null, city: "Pointe-Noire", newsletter: true, emailVerified: true, lastLoginAt: daysAgo(0.1), createdAt: daysAgo(75) },
    { id: "member-2", fullName: "Gérard Entreprise", email: "entreprise@demo.example", accountType: "entreprise", phone: "+242 06 000 22 22", companyName: COMPANY_ROWS[0][0], city: null, newsletter: false, emailVerified: true, lastLoginAt: daysAgo(0.4), createdAt: daysAgo(60) },
    ...NAMES.slice(0, 22).map((fullName, i) => {
      const business = i % 3 === 1;
      return {
        id: `member-${i + 3}`, fullName, email: mail(fullName), accountType: business ? "entreprise" : "candidat", phone: phone(i),
        companyName: business ? pick(COMPANY_ROWS, i)[0] : null, city: pick(["Pointe-Noire", "Brazzaville", "Dolisie"], i),
        newsletter: i % 2 === 0, emailVerified: i % 4 !== 3, lastLoginAt: i % 5 === 4 ? null : spread(i), createdAt: spread(i, 4),
      };
    }),
  ].map((m, i) => ({ active: i !== 9, avatarUrl: null, ...m }));

  const companies: Rec[] = COMPANY_ROWS.map(([name, sector, city, size], i) => ({
    id: `company-${i + 1}`, name, sector, city, size, country: "Congo", rccm: `CG-DEMO-${1000 + i}`, niu: `P0000${1000 + i}`,
    contactName: pick(NAMES, i + 5), contactEmail: mail(pick(NAMES, i + 5)), contactPhone: phone(i + 30), address: `${i + 4} rue de la Démo`, notes: "", createdAt: spread(i, 9), updatedAt: spread(i, 9),
  }));

  // Les comptes de démonstration du site possèdent les premiers dossiers de chaque liste.
  const owner = (i: number, wanted: number[], member: Rec) => (wanted.includes(i) ? member : null);
  const [candidate, business] = members;

  const businessRequests: Rec[] = Array.from({ length: 18 }, (_, i) => {
    const model = pick(BUSINESS, i);
    const mine = owner(i, [0, 1, 3, 4], business);
    const contactName = mine?.fullName ?? pick(NAMES, i * 5);
    const createdAt = spread(i, 3.1);
    const assigned = i % 4 === 0 ? null : staffRef(pick(["user-1", "user-2", "user-4"], i));
    return {
      id: `demande-${i + 1}`, member: mine?.id ?? null, companyName: mine?.companyName ?? pick(COMPANY_ROWS, i)[0], contactName,
      contactEmail: mine?.email ?? mail(contactName), contactPhone: mine?.phone ?? phone(i), ...model,
      status: pick(["new", "in_progress", "new", "in_review", "completed", "in_progress", "cancelled"], i),
      priority: pick(["high", "normal", "urgent", "normal", "low"], i), deadline: i % 3 === 2 ? null : inDays(12 + i * 3),
      assignedTo: assigned, adminNotes: i % 5 === 1 ? "Rappeler le client avant vendredi." : "", createdAt, updatedAt: createdAt,
    };
  });

  const requestEvents: Rec[] = businessRequests.flatMap((r, i) => {
    const at = (hours: number) => new Date(Math.min(Date.now(), new Date(r.createdAt).getTime() + hours * 3600_000)).toISOString();
    const rows: Omit<Rec, "id">[] = [{ request: r.id, eventType: "created", toStatus: "new", actorName: "Site public", createdAt: at(0) }];
    if (r.assignedTo) rows.push({ request: r.id, eventType: "assignment", comment: "Demande assignée", actorName: "Aurélie Démo", createdAt: at(1) });
    if (r.status !== "new") {
      rows.push({ request: r.id, eventType: "status_change", fromStatus: "new", toStatus: "in_review", actorName: r.assignedTo?.fullName ?? "Aurélie Démo", createdAt: at(2) });
      rows.push({ request: r.id, eventType: "comment", comment: "Premier échange téléphonique fait, le besoin est confirmé.", actorName: "Blaise Éditeur", createdAt: at(3) });
      if (r.status !== "in_review")
        rows.push({ request: r.id, eventType: "status_change", fromStatus: "in_review", toStatus: r.status, actorName: r.assignedTo?.fullName ?? "Aurélie Démo", createdAt: at(4) });
    }
    return rows.map((row, j) => ({ id: `event-${i + 1}-${j + 1}`, ...row }) as Rec);
  });

  const requestDocuments: Rec[] = businessRequests.slice(0, 6).flatMap((r, i) => [
    { id: `doc-${i + 1}-1`, request: r.id, type: "devis", name: `devis-demo-${i + 1}.pdf`, url: "#", sizeBytes: 184_320 + i * 9_000, mimeType: "application/pdf", createdAt: r.createdAt },
    { id: `doc-${i + 1}-2`, request: r.id, type: "contrat", name: `contrat-demo-${i + 1}.pdf`, url: "#", sizeBytes: 96_200 + i * 4_000, mimeType: "application/pdf", createdAt: r.createdAt },
  ]);

  const quotes: Rec[] = Array.from({ length: 26 }, (_, i) => {
    const mine = owner(i, [2, 6], business);
    const name = mine?.fullName ?? pick(NAMES, i);
    const createdAt = spread(i, 2.2);
    return {
      id: `devis-${i + 1}`, member: mine?.id ?? null, pole: pick(POLES, i), name, company: mine?.companyName ?? (i % 4 === 3 ? null : pick(COMPANY_ROWS, i + 2)[0]),
      email: mine?.email ?? mail(name), phone: mine?.phone ?? phone(i), budget: pick(["2 000 000 FCFA", "5 000 000 FCFA", null, "750 000 FCFA"], i),
      deadline: pick(["Le mois prochain", "Ce trimestre", null], i), message: pick(QUOTE_TEXTS, i), status: pick(SIMPLE, i), adminNotes: "", createdAt, updatedAt: createdAt,
    };
  });

  const preRegistrations: Rec[] = Array.from({ length: 34 }, (_, i) => {
    const mine = owner(i, [1, 3, 4], candidate);
    const fullName = mine?.fullName ?? pick(NAMES, i + 3);
    const createdAt = spread(i, 1.6);
    return {
      id: `inscription-${i + 1}`, member: mine?.id ?? null, fullName, email: mine?.email ?? mail(fullName), phone: mine?.phone ?? phone(i + 12),
      dateOfBirth: `${1988 + (i % 16)}-0${1 + (i % 9)}-1${i % 9}`, placeOfBirth: pick(["Pointe-Noire", "Dolisie", "Brazzaville"], i), neighborhood: pick(["Quartier A (démo)", "Quartier B (démo)"], i),
      profession: pick(["Étudiant(e)", "Magasinier", "Secrétaire", "Sans emploi", "Comptable"], i), financingType: pick(["Personnel", "Employeur", "Organisme / Bourse", "Personnel"], i),
      idDocumentType: pick(["CNI", "Passeport"], i), idDocumentNumber: `DEMO-${1000 + i}`, training: pick(TRAININGS, i), duration: pick(["3 mois", "6 mois", "6 semaines"], i),
      startDate: inDays(10 + i), status: pick(SIMPLE, i), adminNotes: "", createdAt, updatedAt: createdAt,
    };
  });

  const applications: Rec[] = Array.from({ length: 28 }, (_, i) => {
    const mine = owner(i, [0, 2, 4], candidate);
    const fullName = mine?.fullName ?? pick(NAMES, i + 9);
    const offer = i % 5 === 3 ? null : pick(offers.slice(0, 5), i);
    const createdAt = spread(i, 2);
    return {
      id: `candidature-${i + 1}`, member: mine?.id ?? null, offer: offer && { id: offer.id, title: offer.title, contractType: offer.contractType, location: offer.location },
      fullName, email: mine?.email ?? mail(fullName), phone: mine?.phone ?? phone(i + 40), cvUrl: null,
      coverLetter: "Motivé(e) et disponible rapidement, je souhaite mettre mon expérience au service de votre équipe. Je serais heureux(se) d'en parler lors d'un entretien.",
      status: pick(APPLICATION, i), adminNotes: "", createdAt, updatedAt: createdAt,
    };
  });

  const messages: Rec[] = Array.from({ length: 20 }, (_, i) => {
    const mine = i === 0 || i === 3 ? candidate : i === 1 || i === 2 ? business : null;
    const name = mine?.fullName ?? pick(NAMES, i + 14);
    const meeting = i % 2 === 1;
    const createdAt = spread(i, 2.6);
    return {
      id: `message-${i + 1}`, member: mine?.id ?? null, kind: meeting ? "rendez-vous" : "contact", name, email: mine?.email ?? mail(name), phone: mine?.phone ?? phone(i + 55),
      subject: meeting ? null : pick(SUBJECTS, i / 2), reason: meeting ? pick(REASONS, (i - 1) / 2) : null, preferredDate: meeting ? inDays(2 + i) : null, timeSlot: meeting ? pick(["matin", "apres-midi"], (i - 1) / 2) : null,
      message: "Bonjour, j'aimerais avoir plus d'informations. Merci de me recontacter dans la journée si possible.", status: pick(["new", "new", "in_review", "completed"], i), adminNotes: "", createdAt, updatedAt: createdAt,
    };
  });

  const subscribers: Rec[] = Array.from({ length: 46 }, (_, i) => ({
    id: `abonne-${i + 1}`, email: `abonne${i + 1}@demo.example`, source: pick(["site", "événement", "espace-client"], i), active: i % 9 !== 8, createdAt: spread(i, 1.9), updatedAt: spread(i, 1.9),
  }));

  const media: Rec[] = images.map((image, i) => ({
    id: `media-${i + 1}`, ...image, alt: "Image de démonstration", mimeType: "image/jpeg", sizeBytes: 90_000 + i * 11_000, width: 1280, height: 853, folder: pick(["general", "blog", "formations"], i), createdAt: spread(i, 5), updatedAt: spread(i, 5),
  }));

  const notifications: Rec[] = [
    ...businessRequests.slice(0, 3).map((r) => ({ title: `Nouvelle demande business — ${r.companyName}`, message: r.title, link: `/business-requests/${r.id}`, createdAt: r.createdAt })),
    ...quotes.slice(0, 3).map((q) => ({ title: `Nouvelle demande de devis — ${q.name}`, message: q.pole, link: `/quotes/${q.id}`, createdAt: q.createdAt })),
    ...applications.slice(0, 3).map((a) => ({ title: `Nouvelle candidature — ${a.fullName}`, message: a.offer?.title ?? "Candidature spontanée", link: `/applications/${a.id}`, createdAt: a.createdAt })),
    { type: "success", title: "Session Excel complète", message: "Les douze places sont réservées.", link: null, createdAt: daysAgo(2.2) },
    { type: "warning", title: "Offre bientôt expirée", message: "Agent logistique, dans 12 jours.", link: "/offers/offer-4", createdAt: daysAgo(3.1) },
    { type: "error", title: "Email non distribué", message: "Une adresse d'abonné semble invalide.", link: "/subscribers", createdAt: daysAgo(6) },
  ]
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map((n, i) => ({ id: `notification-${i + 1}`, type: "info", user: null, read: i > 4, ...n }));

  return {
    users: STAFF.map((u) => ({ ...u })), members, companies, offers, formations, posts, media, subscribers, notifications,
    quotes, applications, messages, "business-requests": businessRequests, "pre-registrations": preRegistrations,
    requestEvents, requestDocuments, settings: structuredClone(SETTINGS),
  };
}
