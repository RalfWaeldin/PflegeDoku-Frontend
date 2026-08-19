import { useAuth } from "../context/AuthContext";

export default function Header() {
  const { user, logout } = useAuth();

  const displayName = user
    ? `${user.vorname || ""} ${user.nachname || user.mitarbeiterId || ""}`.trim()
    : "";

  return (
    <header className="bg-white p-5 rounded-xl shadow-sm border border-slate-200 flex justify-between items-center">
      <div>
        <h1 className="text-xl font-bold text-slate-800">
          Visiten-Dokumentation
        </h1>
        {displayName && (
          <p className="text-xs text-slate-500 mt-0.5">
            Angemeldet als:{" "}
            <span className="font-semibold text-slate-700">{displayName}</span>
          </p>
        )}
      </div>

      <div className="flex items-center gap-3">
        <span className="text-xs font-semibold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full">
          Vite + React
        </span>
        <button
          onClick={logout}
          className="text-xs px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 font-medium border border-slate-200 transition cursor-pointer"
        >
          🚪 Abmelden
        </button>
      </div>
    </header>
  );
}
