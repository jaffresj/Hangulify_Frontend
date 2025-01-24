import { createRouter, createWebHistory } from "vue-router";
import { authService } from "@/services/authService";

import Accueil from "../components/Accueil.vue";
import Login from "../components/Login.vue";
import Signup from "../components/Signup.vue";
import NotFound from "../components/NotFound.vue";
import ForgotPassword from "../components/ForgotPassword.vue";
import ResetPassword from "../components/ResetPassword.vue";

const routes = [
  {
    path: "/",
    name: "Accueil",
    component: Accueil,
    meta: { title: "Hangulify - Accueil" },
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
    meta: { title: "Hangulify - Connexion", hideHeader: true },
  },
  {
    path: "/signup",
    name: "Signup",
    component: Signup,
    meta: { title: "Hangulify - Inscription", hideHeader: true },
  },
  {
    path: "/forgotPassword",
    name: "forgotPassword",
    component: ForgotPassword,
    meta: { title: "Hangulify - Mot de passe oublié", hideHeader: true },
  },
  {
    path: "/resetPassword",
    name: "resetPassword",
    component: ResetPassword,
    meta: { title: "Hangulify - Réinitialiser mot de passe", hideHeader: true },
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: NotFound,
    meta: { title: "Hangulify - Page non trouvée", hideHeader: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach(async (to, from, next) => {
  document.title = to.meta.title || "Hangulify";
  document.hideHeader = to.meta.hideHeader || false;
  const token = localStorage.getItem("accessToken");
  const refreshToken = localStorage.getItem("refreshToken");

  if (to.meta.requiresAuth) {
    if (!token) {
      next("/login");
    } else {
      const isValid = await authService.validateToken(token);
      if (isValid) {
        next();
      } else {
        const newToken = await authService.refreshAccessToken(refreshToken);
        if (newToken) {
          localStorage.setItem("accessToken", newToken);
          next();
        } else {
          localStorage.clear();
          next("/login?message=session-expired");
        }
      }
    }
  } else if (to.path === "/login" && token) {
    const isValid = await authService.validateToken(token);
    if (isValid) {
      next("/");
    } else {
      const newToken = await authService.refreshAccessToken(refreshToken);
      if (newToken) {
        localStorage.setItem("accessToken", newToken);
        next("/");
      } else {
        localStorage.clear();
        next();
      }
    }
  } else {
    next();
  }
});

export default router;
