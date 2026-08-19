import { createContext, useContext, useState, useEffect } from "react";
import { fetchWithAuth } from "../api/client";

const AuthContext = createContext(null);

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

  const login = async (mitarbeiterId, passwort) => {
    const data = await fetchWithAuth("/auth/login", {
      method: "POST",
      body: JSON.stringify({ mitarbeiterId, passwort }),
    });

    if (data.token) {
      localStorage.setItem("jwt_token", data.token);
      setUser(data);
    }
  };

  const logout = async () => {
    try {
      await fetchWithAuth("/auth/logout", { method: "POST" });
    } catch (e) {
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

export const useAuth = () => useContext(AuthContext);
