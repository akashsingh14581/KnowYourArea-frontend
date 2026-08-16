import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://knowyourarea-backend-1.onrender.com/api",
  withCredentials: true, // cookies automatically send hongi
});

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAuthEndpoint =
      error.config?.url?.includes("/auth/login") ||
      error.config?.url?.includes("/auth/register");

    if (error.response?.status === 401 && !isAuthEndpoint) {
      localStorage.removeItem("user");
    }

    return Promise.reject(error);
  }
);

export default api;