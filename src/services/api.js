import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3000";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
apiClient.interceptors.request.use(
  (config) => {
    console.log(`API Request: ${config.method?.toUpperCase()} ${config.url}`);
    return config;
  },
  (error) => {
    console.error("API Request Error:", error);
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    console.error("API Response Error:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const chatAPI = {
  sendMessage: (sessionId, message) =>
    apiClient.post("/api/chat/message", { sessionId, message }),

  streamMessage: (sessionId, message) => {
    const url = `${API_BASE_URL}/api/chat/stream`;
    return fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ sessionId, message }),
    });
  },

  getSessionHistory: (sessionId) =>
    apiClient.get(`/api/session/${sessionId}/history`),

  clearSession: (sessionId) => apiClient.delete(`/api/session/${sessionId}`),

  createSession: () => apiClient.post("/api/session/create"),

  getSessionStats: (sessionId) =>
    apiClient.get(`/api/session/${sessionId}/stats`),
};

// Health check
export const healthAPI = {
  check: () => apiClient.get("/health"),
};

export default apiClient;
