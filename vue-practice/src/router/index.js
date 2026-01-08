import { createRouter, createWebHistory } from "vue-router";

import DashboardLayout from "@/layout/DashboardLayout.vue";
import LoginView from "@/views/auth/LoginView.vue";
import RegisterView from "@/views/auth/RegisterView.vue";

import DashboardView from "@/views/pages/dashboard/DashboardView.vue";
import ArticleView from "@/views/pages/article/ArticleView.vue";
import CreateArticle from "@/views/pages/article/CreateArticle.vue";
import CategoryView from "@/views/pages/category/CategoryView.vue";
import ArticleDetail from "@/views/pages/dashboard/ArticleDetail.vue";

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  linkActiveClass: "active btn btn-warning",
  routes: [
    // ===== AUTH =====
    {
      path: "/login",
      name: "LoginView",
      component: LoginView,
      meta: { title: "Login Page" },
    },
    {
      path: "/register",
      name: "RegisterView",
      component: RegisterView,
      meta: { title: "Register Page" },
    },

    // ===== DASHBOARD =====
    {
      path: "/",
      component: DashboardLayout,
      meta: { requiresAuth: true },
      children: [
        {
          path: "dashboard",
          name: "DashboardView",
          component: DashboardView,
          meta: { title: "Dashboard Page" },
        },
        {
          path: "article",
          name: "ArticleView",
          component: ArticleView,
          meta: { title: "Article Page" },
        },
        {
          path: "article/create",
          name: "CreateArticle",
          component: CreateArticle,
          meta: { title: "Create Article Page" },
        },
        {
          path: "update/:id",
          name: "updateArticle",
          component: CreateArticle,
          meta: { title: "update Article Page" },
        },
        {
          path: "/article/:id",
          name: "ArticleDetail",
          component: ArticleDetail,
          meta: { title: "Article Detail Page" },
        },
        {
          path: "category",
          name: "CategoryView",
          component: CategoryView,
          meta: { title: "Category Page" },
        },
      ],
    },

    {
      path: "/:pathMatch(.*)*",
      redirect: "/dashboard",
    },
  ],
});
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem("token");

  document.title = to.meta.title
    ? `${to.meta.title} | App Kon Khmer`
    : "App Kon Khmer";

  if (to.meta.requiresAuth && !token) {
    return next({ name: "LoginView" });
  }

  if ((to.name === "LoginView" || to.name === "RegisterView") && token) {
    return next({ name: "DashboardView" });
  }

  next();
});
export default router;
