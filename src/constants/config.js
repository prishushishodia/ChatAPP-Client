// API base URL — override with VITE_SERVER in a .env file if needed.
// Dev builds default to the local backend, production builds to the deployed one.
export const server =
  import.meta.env.VITE_SERVER ||
  (import.meta.env.DEV
    ? "http://localhost:3000"
    : "https://chatapp-backend-yffv.onrender.com");
