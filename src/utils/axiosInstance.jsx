import axios from "axios";

const axioxInstance = axios.create({
  baseUrl: import.meta.env.VITE_API_URL,
});

// setiap request otomatis tambah token
axioxInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// kalo 401, redirect ke login
axioxInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  },
);

export default axioxInstance;
