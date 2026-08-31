# PflegeDoku – Frontend

The **PflegeDoku Frontend** is a modern, responsive Single Page Application (SPA) designed for the digital recording and AI-assisted evaluation of nursing dictations in senior care facilities. The application allows nursing staff to quickly enter voice or text dictations and process them into structured documentation.

---

## 🛠 Tech Stack & Frameworks

- **Core Framework:** [React 18](https://react.dev/)
- **Build Tool & Dev Server:** [Vite](https://vitejs.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) (via `@tailwindcss/vite`)
- **State & Authentication:** React Context API (`AuthContext`, `useAuth`)
- **HTTP Client:** Custom `fetch` wrapper (`fetchWithAuth`) featuring automatic JWT Bearer token handling
- **Icons:** Lucide React / Heroicons (optional)

---

## 📁 Project Structure

```text
pflegedoku-frontend/
├── public/
│   └── favicon.svg
├── src/
│   ├── api/
│   │   └── client.js             # API client for HTTP requests & JWT injection
│   ├── components/
│   │   ├── Header.jsx            # Application header & user status
│   │   ├── Login.jsx             # Login form (Employee ID & Password)
│   │   ├── DiktatInput.jsx       # Speech input & text area for dictations
│   │   └── ResultView.jsx        # View for AI-analyzed documentation results
│   ├── context/
│   │   ├── AuthContext.jsx       # Authentication & session management
│   │   └── useAuth.js            # Custom hook for auth context access
│   ├── App.jsx                   # Main application component & routing logic
│   ├── index.css                 # Global CSS & Tailwind v4 import (@import "tailwindcss";)
│   └── main.jsx                  # Application entry point & provider wrapping
├── .env                          # Local environment variables (do not commit to Git!)
├── index.html                    # HTML5 entry template
├── package.json                  # Dependencies and scripts
└── vite.config.js                # Vite & Tailwind configuration

```

---

## ⚙️ Setup & Installation

Prerequisites

    Node.js: >= 18.x

    npm: >= 9.x

    Running PflegeDoku Backend (Spring Boot)

1. Clone Repository & Install Dependencies
   Bash

   cd pflegedoku-frontend
   npm install

2. Configure Environment Variables

   Create a .env file in the root directory of the frontend project:
   Code-Snippet

   ### Frontend Dev-Server Port

   VITE_PORT=5173

   ### Spring Boot Backend URL

   VITE_BACKEND_URL=http://localhost:3000

---

## 🚀 Development & Build

Start Development Server Bash

    npm run dev

The application will be accessible at http://localhost:5173 (or the custom port defined in .env). Vite automatically reloads configuration upon .env file modifications.

Production Build Bash

    npm run build

The optimized production bundle will be generated in the dist/ directory.

Preview Production Build Bash

    npm run preview

---

## 🔐 Authentication & Session Handling

    JWT Handling: Upon successful authentication (POST /api/auth/login), the returned JWT is stored in localStorage under jwt_token.

    Inactivity Auto-Logout: The AuthProvider monitors user activities (mousemove, keydown, click, scroll, touchstart). After 15 minutes of inactivity, an automatic logout and session clearing are triggered.

    Request Interceptor: The API client (src/api/client.js) automatically appends the Authorization: Bearer <token> header to all outgoing requests.

---

## 🛰 API Integration (src/api/client.js)

The frontend communicates directly with the Spring Boot backend using the address configured in VITE_BACKEND_URL:

JavaScript

    const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3000";

    export async function fetchWithAuth(endpoint, options = {}) {
    const cleanEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
    const url = `${BACKEND_URL}/api${cleanEndpoint}`;

    // Request headers & Bearer token logic ...

}

---

## 🎨 Styling with Tailwind CSS v4

This project utilizes Tailwind CSS v4 via the official Vite plugin (@tailwindcss/vite).
Tailwind is imported inside src/index.css:

CSS

    @import "tailwindcss";

No additional postcss.config.js or deprecated @tailwind directives are required.
