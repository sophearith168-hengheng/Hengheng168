import axios from "axios";
import { useAuthStore } from "@/stores/auth";

let api = axios.create({
  baseURL:
    import.meta.env.VITE_BASE_URL || " http://blogs.csm.linkpc.net/api/v1",
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});
api.interceptors.request.use((config) => {
  const authStore = useAuthStore();
  if (authStore.token) {
    config.headers.Authorization = `Bearer ${authStore.token}`;
  }
  return config;
});

export default api;
