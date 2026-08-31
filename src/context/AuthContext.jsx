import { createContext, useState, useEffect } from "react";
import { fetchWithAuth } from "../api/client";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkSession() {
      const token = localStorage.getItem("jwt_token");
      if (!token) {
        setLoading(false);
        return;
      }
      try {
        const userData = await fetchWithAuth("/auth/me");
        setUser(userData);
      } catch (err) {
        console.error("Session-Prüfung fehlgeschlagen:", err);
      } finally {
        setLoading(false);
      }
    }
    checkSession();
  }, []);

  useEffect(() => {
    // Wenn kein User eingeloggt ist, brauche wir keinen Timer
    if (!user) return;

    // Timeout-Dauer (z. B. 15 Minuten)
    const TIMEOUT_MS = 15 * 60 * 1000;
    let timeoutId;

    const handleLogout = () => {
      console.log("handleEffect Logout");
      sessionStorage.setItem("session_expired", "true");
      localStorage.removeItem("jwt_token");
      window.location.reload();
    };

    // Timer zurücksetzen bei Aktivität
    const resetTimer = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(handleLogout, TIMEOUT_MS);
      console.log("handleEffect Reset");
    };

    // Events definieren, die als "Aktivität" gelten
    const events = ["mousemove", "keydown", "click", "scroll", "touchstart"];

    // Event Listener registrieren & ersten Timer starten
    events.forEach((event) => window.addEventListener(event, resetTimer));
    resetTimer();

    // Cleanup beim Unmount oder Logout
    return () => {
      if (timeoutId) clearTimeout(timeoutId);
      events.forEach((event) => window.removeEventListener(event, resetTimer));
      console.log("handleEffect CleanUp");
    };
  }, [user]);

  const login = async (mitarbeiterId, passwort) => {
    const data = await fetchWithAuth("/auth/login", {
      method: "POST",
      body: JSON.stringify({ mitarbeiterId, passwort }),
    });

    console.log("Login Response Data:", data); // <-- HIER PRÜFEN

    if (data.token) {
      localStorage.setItem("jwt_token", data.token);
      setUser(data);
    } else {
      console.warn("Kein 'token'-Feld in der Response gefunden!", data);
    }
  };

  const logout = async () => {
    try {
      await fetchWithAuth("/auth/logout", { method: "POST" });
    } catch {
      // Ignorieren falls Backend stateless ist
    }
    localStorage.removeItem("jwt_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

//export const useAuth = () => useContext(AuthContext);
