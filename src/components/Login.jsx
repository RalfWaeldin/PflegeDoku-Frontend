// Login.jsx
import { useState } from "react";
import { useAuth } from "../context/useAuth";

export default function Login() {
  const { login } = useAuth();
  const [mitarbeiterId, setMitarbeiterId] = useState("");
  const [passwort, setPasswort] = useState("");
  const [error, setError] = useState("");
  const [sessionExpiredMsg, setSessionExpiredMsg] = useState(() => {
    const isExpired = sessionStorage.getItem("session_expired");
    if (isExpired) {
      sessionStorage.removeItem("session_expired");
      return "Zeitüberschreitung! Bitte loggen Sie sich erneut ein.";
    }
    return "";
  });
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSessionExpiredMsg("");
    setSubmitting(true);

    try {
      await login(mitarbeiterId, passwort);
    } catch (err) {
      setError(
        err.message || "Anmeldung fehlgeschlagen. Bitte Zugangsdaten prüfen.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4">
      <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-200 w-full max-w-md">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-slate-800">Anmeldung</h1>
          <p className="text-sm text-slate-500 mt-1">
            Visiten-Dokumentationssystem
          </p>
        </div>

        {/* Hinweis bei automatischer Session-Zeitüberschreitung */}
        {sessionExpiredMsg && (
          <div className="mb-4 p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs font-medium text-amber-800 flex items-center gap-2">
            <span>⚠️</span> {sessionExpiredMsg}
          </div>
        )}

        {/* Standard-Fehler bei falschen Logindaten */}
        {error && (
          <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-xs text-red-600">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Mitarbeiter-ID
            </label>
            <input
              type="text"
              required
              value={mitarbeiterId}
              onChange={(e) => setMitarbeiterId(e.target.value)}
              placeholder="z. B. M-10042"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Passwort
            </label>
            <input
              type="password"
              required
              value={passwort}
              onChange={(e) => setPasswort(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white text-sm font-semibold rounded-lg shadow-sm transition cursor-pointer mt-2"
          >
            {submitting ? "Anmelden..." : "Anmelden"}
          </button>
        </form>
      </div>
    </div>
  );
}
