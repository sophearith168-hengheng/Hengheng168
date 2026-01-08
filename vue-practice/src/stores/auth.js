import { defineStore } from "pinia";
import axios from "axios";
import { ref } from "vue";
import api from "../../API/api";

export const useAuthStore = defineStore("auth", () => {
  // STATE
  const user = ref(null);
  const token = ref(localStorage.getItem("token") || null);
  const errorMessage = ref("");

  // Article states
  const articles = ref([]);
  const loading = ref(false);

  if (token.value) {
    axios.defaults.headers.common.Authorization = `Bearer ${token.value}`;
  }

  // LOGIN
  const login = async (email, password) => {
    try {
      const res = await api.post("auth/login", { email, password });
      user.value = res.data.data.user;
      token.value = res.data.data.token;

      localStorage.setItem("token", token.value);
      axios.defaults.headers.common.Authorization = `Bearer ${token.value}`;
    } catch (error) {
      if (error.response?.data?.message === "Invalid email or password.") {
        errorMessage.value = "ខុសអ៊ីមែល ឬ ពាក្យសម្ងាត់ហើយប្រូ​​";
      }
      throw error;
    }
  };

  // LOGOUT
  const logout = async () => {
    try {
      await api.post("auth/logout");
    } catch (error) {
      console.warn("Logout failed:", error.response?.data);
    } finally {
      user.value = null;
      token.value = null;

      localStorage.removeItem("token");
      delete axios.defaults.headers.common.Authorization;
    }
  };

  // GET ARTICLES
  const getAllArticle = async () => {
    loading.value = true;
    errorMessage.value = "";
    try {
      const res = await api.get("/articles");
      articles.value = res.data.data;
    } catch (error) {
      console.warn("Fetching articles failed:", error.response?.data);
      errorMessage.value = "មានបញ្ហាក្នុងការទាញយកអត្ថបទ។";
    } finally {
      loading.value = false;
    }
  };

  return {
    user,
    token,
    errorMessage,
    articles,
    loading,
    login,
    logout,
    getAllArticle,
  };
});
