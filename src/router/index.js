import { createRouter, createWebHistory } from "vue-router";
import Accueil from "../components/Accueil.vue";
import Login from "../components/Login.vue";
import Signup from "../components/Signup.vue";
import NotFound from "../components/NotFound.vue"; // Importer le composant 404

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

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || "Hangulify";
  document.hideHeader = to.meta.hideHeader || false;
  next();
});

export default router;
