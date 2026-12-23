import { tokenStore } from "@/lib/api";
import { demoToken } from "../../../demo/api";
import { STAFF } from "../../../demo/people";

const LABELS: Record<string, string> = { "user-1": "Super admin", "user-2": "Éditeur", "user-3": "Lecteur" };

/** Bandeau du mode démo : change de compte fictif en un clic. */
export default function DemoBar() {
  const enter = (id: string | null) => {
    if (id) tokenStore.set(demoToken(id));
    else tokenStore.clear();
    window.location.assign(id ? "/" : "/login");
  };
  return (
    <div data-demo-bar className="fixed bottom-3 left-1/2 z-50 flex max-w-[95vw] -translate-x-1/2 flex-wrap items-center justify-center gap-1 rounded-2xl bg-navy-deep px-3 py-2 text-xs text-white shadow-lg">
      <span className="px-2 font-semibold">Démo, données fictives</span>
      {STAFF.filter((u) => LABELS[u.id]).map((u) => (
        <button key={u.id} type="button" className="rounded-full px-3 py-1.5 hover:bg-white/15" onClick={() => enter(u.id)}>
          {LABELS[u.id]}
        </button>
      ))}
      <button type="button" className="rounded-full px-3 py-1.5 hover:bg-white/15" onClick={() => enter(null)}>
        Connexion
      </button>
    </div>
  );
}
