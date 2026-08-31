// client.js
const BASE_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

export async function fetchWithAuth(endpoint, options = {}) {
  const token = localStorage.getItem("jwt_token");

  const cleanEndpoint = endpoint.startsWith("/") ? endpoint : `/${endpoint}`;

  const url = `${BASE_URL}/api${cleanEndpoint}`;

  const headers = {
    ...options.headers,
    Authorization: token ? `Bearer ${token}` : "",
  };

  if (!(options.body instanceof FormData)) {
    headers["Content-Type"] = "application/json";
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  // 1. Sliding Session: Neues Token aus Response-Header abgreifen, falls vorhanden
  const refreshedToken = response.headers.get("X-Refresh-Token");

  console.log(`[API CALL] Endpoint: ${endpoint} | Status: ${response.status}`);

  if (refreshedToken) {
    console.log("-> X-Refresh-Token im Header GEFUNDEN!");
    const decoded = parseJwt(refreshedToken);
    if (decoded && decoded.iat && decoded.exp) {
      const created = new Date(decoded.iat * 1000).toLocaleTimeString();
      const expires = new Date(decoded.exp * 1000).toLocaleTimeString();
      console.log(`-> Token Erstellt: ${created} | Gültig bis: ${expires}`);
    } else {
      console.log(
        "-> Token vorhanden, konnte aber nicht vollständig decodiert werden.",
      );
    }
    localStorage.setItem("jwt_token", refreshedToken);
  } else {
    console.warn("-> KEIN X-Refresh-Token im Response-Header empfangen!");
  }

  if (response.status === 401) {
    console.warn("[API CALL] response: Status 401");
    // Bei /auth/login KEINEN Reload ausführen
    if (endpoint === "/auth/login") {
      throw new Error("Mitarbeiter-ID oder Passwort ungültig.");
    }

    // Bei geschützten Endpunkten: Grund für Timeout im Storage merken & Token löschen
    sessionStorage.setItem("session_expired", "true");
    localStorage.removeItem("jwt_token");

    window.location.reload();
    throw new Error("Zeitüberschreitung! Bitte loggen Sie sich ein.");
  }

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `Fehler (${response.status})`);
  }

  return response.status !== 204 ? await response.json() : null;
}

// Hilfsfunktion: Decodiert den JWT-Payload ohne externe Bibliothek
function parseJwt(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join(""),
    );
    return JSON.parse(jsonPayload);
  } catch (e) {
    console.error("Fehler beim Decodieren des Tokens:", e);
    return null;
  }
}
