import { buildDb, type Db, type Rec } from "./people";
import { daysAgo } from "./content";

/**
 * Fausse API du mode démo : reproduit en mémoire les réponses de backend/ pour
 * l'admin, le site public et l'espace client. Aucun appel réseau, aucune base ;
 * tout revient à l'état initial au rechargement de la page.
 */

export type DemoRequest = {
  method: string;
  /** Chemin après /api, ex. « /public/formations ». */
  path: string;
  params: Record<string, any>;
  body: any;
  token: string | null;
};
export type DemoResponse = { status: number; data: unknown };

/** Jeton de démo : reconnu uniquement par cette fausse API, jamais par la vraie. */
export const demoToken = (id: string) => `demo:${id}`;

class Failure extends Error {
  constructor(
    readonly status: number,
    message: string,
  ) {
    super(message);
  }
}

const SEARCH: Record<string, string[]> = {
  companies: ["name", "sector", "city", "contactName", "contactEmail"],
  quotes: ["name", "company", "email", "message"],
  "pre-registrations": ["fullName", "email", "phone", "profession"],
  offers: ["title", "description", "location", "sector"],
  applications: ["fullName", "email", "phone"],
  formations: ["title", "description", "category"],
  posts: ["title", "excerpt", "content", "category"],
  messages: ["name", "email", "subject", "message", "reason"],
  subscribers: ["email", "source"],
  members: ["fullName", "email", "companyName", "phone", "city"],
  users: ["fullName", "email"],
  media: ["name", "alt", "folder"],
  "business-requests": ["title", "companyName", "contactName", "contactEmail", "description"],
};
const RESERVED = ["page", "limit", "q", "sort"];
const OPEN = ["new", "in_review", "in_progress", "submitted", "reviewed", "shortlisted"];
const DAY = 86_400_000;

const byDateDesc = (a: Rec, b: Rec) => String(b.createdAt).localeCompare(String(a.createdAt));
const now = () => new Date().toISOString();
const frDate = (value: string) => new Date(value).toLocaleDateString("fr-FR");
const slugify = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Mêmes types de demandes et mêmes résumés que backend/controllers/account.controller.js. */
const KINDS: Record<string, { label: string; summary: (d: Rec) => { title: string; subtitle: string } }> = {
  "business-requests": { label: "Business Center", summary: (d) => ({ title: d.title, subtitle: d.companyName }) },
  quotes: { label: "Devis", summary: (d) => ({ title: `Devis — ${d.pole}`, subtitle: d.company ?? d.name }) },
  "pre-registrations": { label: "Pré-inscription", summary: (d) => ({ title: d.training, subtitle: `Début souhaité : ${frDate(d.startDate)}` }) },
  applications: { label: "Candidature", summary: (d) => ({ title: d.offer?.title ? `Candidature — ${d.offer.title}` : "Candidature spontanée", subtitle: d.email }) },
  messages: {
    label: "Message",
    summary: (d) =>
      d.kind === "rendez-vous"
        ? { title: `Rendez-vous — ${d.reason}`, subtitle: d.preferredDate ? frDate(d.preferredDate) : "" }
        : { title: d.subject || "Message", subtitle: "Contact" },
  },
};

export function createDemoApi(images: { name: string; url: string }[] = []) {
  const db: Db = buildDb(images);
  let sequence = 0;
  const newId = (prefix: string) => `${prefix}-demo-${++sequence}`;

  const table = (name: string): Rec[] => {
    if (!(name in SEARCH)) throw new Failure(404, "Ressource introuvable");
    return db[name as "quotes"];
  };
  const find = (rows: Rec[], id: string) => {
    const row = rows.find((r) => r.id === id);
    if (!row) throw new Failure(404, "Ressource introuvable");
    return row;
  };
  const removeFrom = (rows: Rec[], id: string) => {
    rows.splice(rows.indexOf(find(rows, id)), 1);
    return { status: 204, data: null };
  };
  const ok = (data: unknown, status = 200): DemoResponse => ({ status, data });

  function paginate(rows: Rec[], params: DemoRequest["params"]) {
    const page = Math.max(1, Number(params.page) || 1);
    const limit = Math.min(100, Number(params.limit) || 20);
    return { items: rows.slice((page - 1) * limit, page * limit), page, limit, total: rows.length, pages: Math.max(1, Math.ceil(rows.length / limit)) };
  }

  function list(name: string, params: DemoRequest["params"]) {
    const q = String(params.q ?? "").trim().toLowerCase();
    const filters = Object.entries(params).filter(([k, v]) => !RESERVED.includes(k) && v !== undefined && v !== "" && v !== "all");
    const rows = table(name)
      .filter((r) => filters.every(([k, v]) => String(v).split(",").includes(String(r[k]?.id ?? r[k]))))
      .filter((r) => !q || SEARCH[name].some((f) => String(r[f] ?? "").toLowerCase().includes(q)));
    const sort = String(params.sort ?? "-createdAt");
    const field = sort.replace(/^-/, "");
    const direction = sort.startsWith("-") ? -1 : 1;
    rows.sort((a, b) => direction * String(a[field] ?? "").localeCompare(String(b[field] ?? ""), "fr", { numeric: true }));
    return paginate(rows, params);
  }

  /** Références (offre, personne assignée) développées comme le fait l'API. */
  function resolve(body: Rec) {
    const next = { ...body };
    if (typeof next.assignedTo === "string") {
      const user = find(db.users, next.assignedTo);
      next.assignedTo = { id: user.id, fullName: user.fullName, email: user.email };
    }
    if (typeof next.offer === "string") {
      const offer = find(db.offers, next.offer);
      next.offer = { id: offer.id, title: offer.title, contractType: offer.contractType, location: offer.location };
    }
    return next;
  }

  function insert(name: string, body: Rec, extra: Record<string, unknown> = {}) {
    const item = { ...resolve(body), ...extra, id: newId(name), createdAt: now(), updatedAt: now() } as Rec;
    if ((name === "formations" || name === "posts") && !item.slug) item.slug = slugify(item.title);
    table(name).unshift(item);
    return item;
  }

  const logEvent = (request: string, actorName: string, event: Record<string, unknown>) =>
    db.requestEvents.push({ id: newId("event"), request, actorName, createdAt: now(), ...event });

  // --- Tableau de bord --------------------------------------------------------

  const STREAMS = { businessRequests: "business-requests", quotes: "quotes", preRegistrations: "pre-registrations", applications: "applications", messages: "messages" } as const;
  const between = (rows: Rec[], from: number, to: number) =>
    rows.filter((r) => r.createdAt >= daysAgo(from) && r.createdAt < daysAgo(to)).length;
  const mapStreams = <T,>(build: (rows: Rec[]) => T) =>
    Object.fromEntries(Object.entries(STREAMS).map(([key, name]) => [key, build(db[name])]));

  function dashboard() {
    const team = new Map<string, Rec>();
    for (const r of [...db["business-requests"]].sort(byDateDesc)) {
      if (!r.assignedTo || !OPEN.includes(r.status)) continue;
      const entry = team.get(r.assignedTo.id) ?? { ...r.assignedTo, open: 0, current: { id: r.id, title: r.title, status: r.status } };
      entry.open += 1;
      team.set(entry.id, entry);
    }
    const published = (rows: Rec[]) => ({ total: rows.length, published: rows.filter((r) => r.published).length });
    const today = new Date().setHours(0, 0, 0, 0);
    return {
      counts: {
        ...mapStreams((rows) => ({ total: rows.length, pending: rows.filter((r) => ["new", "submitted"].includes(r.status)).length, last30Days: between(rows, 30, -1) })),
        offers: published(db.offers), formations: published(db.formations), posts: published(db.posts),
        subscribers: { total: db.subscribers.filter((s) => s.active).length, last30Days: between(db.subscribers, 30, -1) },
        media: { total: db.media.length }, users: { total: db.users.filter((u) => u.active).length },
      },
      byStatus: mapStreams((rows) => rows.reduce<Record<string, number>>((acc, r) => ({ ...acc, [r.status]: (acc[r.status] ?? 0) + 1 }), {})),
      latest: mapStreams((rows) => [...rows].sort(byDateDesc).slice(0, 8)),
      trends: mapStreams((rows) => ({ current: between(rows, 30, -1), previous: between(rows, 60, 30) })),
      nextAppointment:
        db.messages
          .filter((m) => m.kind === "rendez-vous" && new Date(m.preferredDate).getTime() >= today && OPEN.includes(m.status))
          .sort((a, b) => String(a.preferredDate).localeCompare(String(b.preferredDate)))[0] ?? null,
      team: [...team.values()].sort((a, b) => b.open - a.open).slice(0, 6),
    };
  }

  function activity(params: DemoRequest["params"]) {
    const count = Math.min(26, Math.max(4, Number(params.weeks) || 12));
    const monday = new Date();
    monday.setHours(0, 0, 0, 0);
    monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7) - (count - 1) * 7);
    const inWeek = (rows: Rec[], start: number) =>
      rows.filter((r) => { const t = new Date(r.createdAt).getTime(); return t >= start && t < start + 7 * DAY; }).length;
    const weeks = Array.from({ length: count }, (_, i) => {
      const start = monday.getTime() + i * 7 * DAY;
      const { businessRequests, quotes, preRegistrations, applications } = mapStreams((rows) => inWeek(rows, start));
      return { week: new Date(start + DAY / 2).toISOString().slice(0, 10), businessRequests, quotes, preRegistrations, applications };
    });
    return { weeks, from: monday.toISOString() };
  }

  // --- Back-office --------------------------------------------------------------

  function admin({ method, path, params, body, token }: DemoRequest): DemoResponse {
    const [name, id, sub, subId] = path.split("/").filter(Boolean);
    const session = (user: Rec) => ok({ token: demoToken(user.id), user });

    if (name === "auth") {
      if (id === "bootstrap-status") return ok({ needsBootstrap: false });
      if (id === "logout") return ok(null, 204);
      if (id === "login") {
        // N'importe quel mot de passe convient : il n'y a rien à protéger ici.
        const user = db.users.find((u) => u.email === String(body.email).trim().toLowerCase());
        if (!user) throw new Failure(401, "Email ou mot de passe incorrect");
        return session(user);
      }
    }

    const me = db.users.find((u) => demoToken(u.id) === token);
    if (!me) throw new Failure(401, "Non connecté");

    if (name === "auth") {
      if (id === "change-password") return session(me);
      if (method === "PATCH") Object.assign(me, body);
      return ok({ user: { ...me } });
    }
    if (name === "stats") return ok(id === "activity" ? activity(params) : dashboard());
    if (name === "settings") {
      if (method === "PUT") db.settings[id] = body.value;
      return ok({ settings: structuredClone(db.settings) });
    }
    if (name === "notifications") {
      const rows = db.notifications;
      if (id === "read-all") rows.forEach((n) => (n.read = true));
      else if (sub === "read") find(rows, id).read = true;
      else if (method === "DELETE") return removeFrom(rows, id);
      else if (method === "POST") rows.unshift({ type: "info", ...body, id: newId("notification"), read: false, createdAt: now() });
      const visible = params.unread === "true" ? rows.filter((n) => !n.read) : rows;
      return ok({ ...paginate(structuredClone(visible), params), unread: rows.filter((n) => !n.read).length });
    }
    if (name === "users" && id === "assignable")
      return ok({ items: db.users.filter((u) => u.active && u.role !== "viewer").map(({ id, fullName, email, role }) => ({ id, fullName, email, role })) });
    if (name === "subscribers" && id === "export")
      return ok(new Blob([["email,source,actif", ...db.subscribers.map((s) => `${s.email},${s.source},${s.active ? "oui" : "non"}`)].join("\n")], { type: "text/csv" }));
    if (name === "media" && method === "POST") {
      const files = (body as FormData).getAll("files") as File[];
      const items = files.map((file) =>
        insert("media", { name: file.name, url: URL.createObjectURL(file), mimeType: file.type, sizeBytes: file.size, folder: String(body.get("folder") ?? "general") } as unknown as Rec),
      );
      return ok({ items }, 201);
    }
    if (name === "business-requests" && sub === "events") {
      if (method === "POST") logEvent(id, me.fullName, { eventType: "comment", comment: body.comment });
      return ok({ items: db.requestEvents.filter((e) => e.request === id) });
    }
    if (name === "business-requests" && sub === "documents") {
      if (method === "DELETE") return removeFrom(db.requestDocuments, subId);
      if (method === "POST") {
        const file = body.get("file") as File;
        db.requestDocuments.unshift({ id: newId("doc"), request: id, type: body.get("type"), name: file.name, url: URL.createObjectURL(file), sizeBytes: file.size, mimeType: file.type, createdAt: now() });
      }
      return ok({ items: db.requestDocuments.filter((d) => d.request === id) });
    }

    const rows = table(name);
    if (method === "GET") return ok(id ? { item: { ...find(rows, id) } } : list(name, params));
    if (method === "DELETE") return removeFrom(rows, id);
    if (method === "POST") {
      const { password: _password, ...rest } = body;
      return ok({ item: insert(name, rest, name === "posts" ? { author: { id: me.id, fullName: me.fullName }, publishedAt: body.published ? now() : null } : {}) }, 201);
    }
    const item = find(rows, id);
    const { password: _password, ...rest } = body;
    const next = resolve(rest);
    if (name === "business-requests") {
      if (next.status && next.status !== item.status) logEvent(id, me.fullName, { eventType: "status_change", fromStatus: item.status, toStatus: next.status });
      if ("assignedTo" in next && next.assignedTo?.id !== item.assignedTo?.id)
        logEvent(id, me.fullName, { eventType: "assignment", comment: next.assignedTo ? "Demande assignée" : "Assignation retirée" });
    }
    if (name === "posts" && next.published && !item.publishedAt) item.publishedAt = now();
    Object.assign(item, next, { updatedAt: now() });
    return ok({ item: { ...item } });
  }

  // --- Site public ----------------------------------------------------------------

  const memberOf = (token: string | null) => db.members.find((m) => demoToken(m.id) === token);

  function site({ method, path, params, body, token }: DemoRequest): DemoResponse {
    const [, name, slug] = path.split("/").filter(Boolean);
    if (method === "GET") {
      if (name === "settings") return ok({ settings: structuredClone(db.settings) });
      const visible = table(name).filter(
        (r) => r.published && (!r.expiresAt || r.expiresAt >= now()) && (!params.category || r.category === params.category),
      );
      if (slug) {
        const item = visible.find((r) => r.slug === slug || r.id === slug);
        if (!item) throw new Failure(404, "Contenu introuvable");
        return ok({ item });
      }
      return ok({ items: visible, total: visible.length });
    }
    if (name === "subscribers") {
      const alreadySubscribed = db.subscribers.some((s) => s.email === body.email);
      if (!alreadySubscribed) insert("subscribers", { ...body, active: true });
      return ok({ alreadySubscribed }, 201);
    }
    const member = memberOf(token)?.id ?? null;
    if (name === "appointments") return ok({ item: insert("messages", body, { member, kind: "rendez-vous", status: "new" }) }, 201);
    const extra = { member, status: name === "applications" ? "submitted" : "new", ...(name === "messages" ? { kind: "contact" } : {}) };
    const item = insert(name, body, extra);
    if (name === "business-requests") logEvent(item.id, "Site public", { eventType: "created", toStatus: "new" });
    return ok({ item }, 201);
  }

  // --- Espace client --------------------------------------------------------------

  const requestsOf = (member: Rec) =>
    Object.entries(KINDS)
      .flatMap(([kind, def]) =>
        db[kind as "quotes"]
          .filter((r) => r.member === member.id)
          .map((r) => ({ id: r.id, kind, kindLabel: def.label, ...def.summary(r), status: r.status as string, createdAt: r.createdAt, updatedAt: r.updatedAt })),
      )
      .sort(byDateDesc);

  function account({ method, path, params, body, token }: DemoRequest): DemoResponse {
    const [, name, kind, id] = path.split("/").filter(Boolean);
    const session = (member: Rec, status = 200) => ok({ token: demoToken(member.id), member: { ...member } }, status);

    if (name === "login") {
      const member = db.members.find((m) => m.email === String(body.email).trim().toLowerCase());
      if (!member) throw new Failure(401, "Email ou mot de passe incorrect");
      return session(member);
    }
    if (name === "register") {
      const { password: _password, ...rest } = body;
      return session(insert("members", { city: null, newsletter: false, ...rest }, { active: true, emailVerified: false }), 201);
    }
    if (name === "logout") return ok(null, 204);
    if (name === "forgot-password") return ok({ ok: true });
    if (name === "reset-password") return session(db.members[0]);
    if (name === "verify-email") return ok({ member: db.members[0], linked: 2 });

    const member = memberOf(token);
    if (!member) throw new Failure(401, "Non connecté");

    if (name === "me") {
      if (method === "DELETE") return removeFrom(db.members, member.id);
      if (method === "PATCH") Object.assign(member, body);
      return ok({ member: { ...member } });
    }
    if (name === "change-password") return session(member);
    if (name === "resend-verification") return ok({ ok: true });

    const items = requestsOf(member);
    if (name === "overview") {
      const checks = [member.fullName, member.phone, member.city, member.emailVerified, member.accountType !== "entreprise" || member.companyName];
      return ok({
        total: items.length,
        open: items.filter((i) => OPEN.includes(i.status)).length,
        completed: items.filter((i) => ["completed", "accepted", "placed"].includes(i.status)).length,
        byKind: Object.fromEntries(Object.keys(KINDS).map((k) => [k, items.filter((i) => i.kind === k).length])),
        latest: items.slice(0, 5),
        profileCompletion: Math.round((checks.filter(Boolean).length / checks.length) * 100),
      });
    }
    if (name === "requests" && !kind) {
      const rows = items
        .filter((i) => !params.kind || i.kind === params.kind)
        .filter((i) => !params.state || (params.state === "open") === OPEN.includes(i.status));
      return ok({ items: rows, total: rows.length });
    }
    if (name === "requests" && KINDS[kind]) {
      const { assignedTo: _a, adminNotes: _n, ...doc } = find(db[kind as "quotes"].filter((r) => r.member === member.id), id);
      const timeline =
        kind === "business-requests"
          ? db.requestEvents
              .filter((e) => e.request === id && ["created", "status_change"].includes(e.eventType))
              .map((e) => ({ type: e.eventType, fromStatus: e.fromStatus, toStatus: e.toStatus, at: e.createdAt }))
          : [{ type: "created", toStatus: null, at: doc.createdAt }];
      return ok({ item: { ...doc, kind, kindLabel: KINDS[kind].label, ...KINDS[kind].summary(doc as Rec) }, timeline });
    }
    throw new Failure(404, "Ressource introuvable");
  }

  return function handle(request: DemoRequest): DemoResponse {
    try {
      const area = request.path.split("/").filter(Boolean)[0];
      return area === "public" ? site(request) : area === "account" ? account(request) : admin(request);
    } catch (error) {
      if (error instanceof Failure) return { status: error.status, data: { error: { message: error.message } } };
      throw error;
    }
  };
}
