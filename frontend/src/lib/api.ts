// Backend adresi. frontend/.env.local veya Docker build argümanı ile değiştirilebilir.
export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

// Sunucu tarafında yapılan istekler için. Docker içinde backend'e servis adıyla erişilir.
export const SERVER_API_URL = process.env.API_INTERNAL_URL || API_BASE_URL;
