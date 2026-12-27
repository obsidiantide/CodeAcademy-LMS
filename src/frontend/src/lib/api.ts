// Base URL of the CodeAcademy LMS Web API. Override with NEXT_PUBLIC_API_URL.
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "https://localhost:7109").replace(/\/+$/, "");
