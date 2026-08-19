const BASE_URL = "http://localhost:8080/api";

export async function fetchWithAuth(endpoint, options = {}) {
  const token = localStorage.getItem("jwt_token");

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    localStorage.removeItem("jwt_token");
    window.location.reload();
    throw new Error("Inkorrekte Anmeldedaten. Bitte erneut anmelden.");
  }

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `Fehler (${response.status})`);
  }

  return response.status !== 204 ? await response.json() : null;
}
