import { memberToken } from "@/lib/api";
import { demoToken } from "../../../demo/api";

const ACCOUNTS = [
  { id: "member-1", label: "Candidat" },
  { id: "member-2", label: "Entreprise" },
];

/** Bandeau du mode démo : ouvre l'espace client d'un compte fictif en un clic. */
export default function DemoBar() {
  const enter = (id: string | null) => {
    if (id) memberToken.set(demoToken(id));
    else memberToken.clear();
    window.location.assign(id ? "/espace" : "/");
  };
  return (
    <div
      data-demo-bar
      className="fixed bottom-3 left-1/2 z-50 flex max-w-[95vw] -translate-x-1/2 flex-wrap items-center justify-center gap-1 rounded-2xl bg-navy-deep px-3 py-2 text-xs text-white shadow-lg"
    >
      <span className="px-2 font-semibold">Démo, données fictives</span>
      {ACCOUNTS.map((a) => (
        <button
          key={a.id}
          type="button"
          className="rounded-full px-3 py-1.5 hover:bg-white/15"
          onClick={() => enter(a.id)}
        >
          {a.label}
        </button>
      ))}
      <button
        type="button"
        className="rounded-full px-3 py-1.5 hover:bg-white/15"
        onClick={() => enter(null)}
      >
        Visiteur
      </button>
    </div>
  );
}
