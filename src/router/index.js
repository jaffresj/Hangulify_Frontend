import { createRouter, createWebHistory } from "vue-router";
import axios from "axios";
import { useUserStore } from "@/stores/userStore.js";

import Accueil from "../components/Accueil.vue";
import Login from "../components/Login.vue";
import Signup from "../components/Signup.vue";
import NotFound from "../components/NotFound.vue";
import ForgotPassword from "../components/ForgotPassword.vue";
import ResetPassword from "../components/ResetPassword.vue";
import VerifyEmail from "../components/VerifyEmail.vue";
import Profile from "../components/Profile.vue";
import RestrictedAccess from "../components/RestrictedAccess.vue";
import DeleteAccount from "@/components/DeleteAccount.vue";
import ProfesseurDashboard from "@/components/ProfesseurDashboard.vue";
import CoursesList from "@/components/CoursesList.vue";
import CourseDetails from "@/components/CourseDetails.vue";
import StudentManager from "@/components/StudentManager.vue";
import StudentHomeworkList from "@/components/StudentHomeworkList.vue";
import StudentSubmitHomework from "@/components/StudentSubmitHomework.vue";
import About from "@/components/About.vue";
import AdminDashboard from "@/components/AdminDashboard.vue";
import MentionsLegales from '@/components/MentionsLegales.vue'
import ConditionsUtilisation from '@/components/ConditionsUtilisation.vue'
import PolitiqueConfidentialite from '@/components/PolitiqueConfidentialite.vue'
import Accessibilite from "@/components/Accessibilite.vue";
import Cookies from "@/components/Cookies.vue";
import Maintenance from "@/components/Maintenance.vue";

const routes = [
  {
    path: "/",
    name: "Accueil",
    component: Accueil,
    meta: { title: "Hangulify", footer: true },
  },
  {
    path: "/login",
    name: "Login",
    component: Login,
    meta: { title: "Hangulify - Connexion", hideHeader: true, footer: false },
  },
  {
    path: "/signup",
    name: "Signup",
    component: Signup,
    meta: { title: "Hangulify - Inscription", hideHeader: true, footer: false },
  },
  {
    path: "/forgotPassword",
    name: "forgotPassword",
    component: ForgotPassword,
    meta: { title: "Hangulify - Mot de passe oublié", hideHeader: true, footer: false },
  },
  {
    path: "/resetPassword",
    name: "resetPassword",
    component: ResetPassword,
    meta: { title: "Hangulify - Réinitialiser mot de passe", hideHeader: true, footer: false },
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    component: NotFound,
    meta: { title: "Hangulify - Page non trouvée", hideHeader: true, footer: false },
  },
  {
    path: "/verify-email",
    name: "VerifyEmail",
    component: VerifyEmail,
    meta: { title: "Hangulify - Vérification email", hideHeader: true, footer: false },
  },
  {
    path: "/profile",
    name: "Profile",
    component: Profile,
    meta: { title: "Hangulify - Profil", requiresAuth: true, footer: true },
  },
  {
    path: "/restricted-access",
    name: "RestrictedAccess",
    component: RestrictedAccess,
    meta: { title: "Hangulify - Accès restreint", hideHeader: true, footer: false },
  },
  {
    path: "/delete-account",
    name: "DeleteAccount",
    component: DeleteAccount,
    meta: { title: "Hangulify - Supprimer compte", requiresAuth: true },
  },
  {
    path: "/professeur-dashboard",
    name: "ProfesseurDashboard",
    component: ProfesseurDashboard,
    meta: { title: "Hangulify - Tableau de bord", requiresAuth: true },
  },
  {
    path: "/courses-list",
    name: "CoursesList",
    component: CoursesList,
    meta: { title: "Hangulify - Liste des cours", footer: true },
  },
  {
    path: "/course/:id",
    name: "CourseDetails",
    component: CourseDetails,
    meta: { title: "Hangulify - Détails du cours", footer: true },
  },
  {
    path: "/student-manager",
    name: "StudentManager",
    component: StudentManager,
    meta: { title: "Hangulify - Gestion des étudiants", requiresAuth: true, footer: true },
  },
  {
    path: "/student-homework-list",
    name: "StudentHomeworkList",
    component: StudentHomeworkList,
    meta: { title: "Hangulify - Liste des devoirs", requiresAuth: true, footer: true },
  },
  {
    path: "/student-submit-homework/:id",
    name: "StudentSubmitHomework",
    component: StudentSubmitHomework,
    meta: { title: "Hangulify - Soumettre devoir", requiresAuth: true, footer: true },
  },
  {
    path: "/about",
    name: "About",
    component: About,
    meta: { title: "Hangulify - À propos", footer: true },
  },
  {
    path: "/admin-dashboard",
    name: "AdminDashboard",
    component: AdminDashboard,
    meta: { title: "Hangulify - Tableau de bord admin", requiresAuth: true },
  },
  {
    path: "/mentions-legales",
    name: "MentionsLegales",
    component: MentionsLegales,
    meta: { title: "Hangulify - Mentions légales", footer: true },
  },
  {
    path: "/conditions-utilisation",
    name: "ConditionsUtilisation",
    component: ConditionsUtilisation,
    meta: { title: "Hangulify - Conditions d'utilisation", footer: true },
  },
  {
    path: "/politique-confidentialite",
    name: "PolitiqueConfidentialite",
    component: PolitiqueConfidentialite,
    meta: { title: "Hangulify - Politique de confidentialité", footer: true },
  },
  {
    path: "/accessibilite",
    name: "Accessibilite",
    component: Accessibilite,
    meta: { title: "Hangulify - Accessibilité", footer: true },
  },
  {
    path: "/cookies",
    name: "Cookies",
    component: Cookies,
    meta: { title: "Hangulify - Cookies", footer: true },
  },
  {
    path: "/maintenance",
    name: "Maintenance",
    component: Maintenance,
    meta: { title: "Hangulify - Maintenance", footer: true },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || "Hangulify";
  document.hideHeader = to.meta.hideHeader || false;

  const token = localStorage.getItem("token");

  const validateToken = () => {
    return axios.get(`${process.env.VUE_APP_API_URL}/auth/validate-token`, {
      headers: { Authorization: `Bearer ${token}` },
    });
  };

  const refreshToken = () => {
    return axios.post(
      `${process.env.VUE_APP_API_URL}/auth/refresh-token`,
      {},
      { withCredentials: true }
    );
  };

  const hasTokenResponse = () => {
    return axios.get(
      `${process.env.VUE_APP_API_URL}/auth/has-refresh-token`,
      {},
      { withCredentials: true }
    );
  };

  const maintenance = () => {
    return axios.get(
      `${process.env.VUE_APP_API_URL}/maintenance`,
      {},
      { withCredentials: true }
    );
  };

  maintenance()
    .then((response) => {
      const data = response.data;

      const user = useUserStore().user;
      console.log("Maintenance status:", data.maintenance);

      
      if ((user == null || user.role !== 'admin' && user.role !== 'superAdmin') && data.maintenance && to.name !== "Maintenance") {
        next({ name: "Maintenance" });
      }
      else {
        if (to.meta.requiresAuth) {
          if (!token) {
            hasTokenResponse()
              .then((response) => {
                if (response.data.hasRefreshToken) {
                  refreshToken()
                    .then((response) => {
                      localStorage.setItem("token", response.data.token);
                      next();
                    })
                    .catch(() => {
                      next({ name: "Login", query: { redirect: to.fullPath } });
                    });
                } else {
                  next({ name: "RestrictedAccess", query: { redirect: to.fullPath } });
                }
              })
              .catch(() => {
                next({ name: "RestrictedAccess", query: { redirect: to.fullPath } });
              });
          } else {
            validateToken()
              .then(() => {
                next();
              })
              .catch(() => {
                refreshToken()
                  .then((response) => {
                    localStorage.setItem("token", response.data.token);
                    next();
                  })
                  .catch(() => {
                    localStorage.clear();
                    next({ name: "Login", query: { redirect: to.fullPath } });
                  });
              });
          }
        } else if ((to.path === "/login" || to.path === "/signup") && token) {
          validateToken()
            .then(() => {
              const redirectPath = to.query.redirect ? to.query.redirect : "/";
              next(redirectPath);
            })
            .catch(() => {
              refreshToken()
                .then((response) => {
                  localStorage.setItem("token", response.data.token);
                  const redirectPath = to.query.redirect ? to.query.redirect : "/";
                  next(redirectPath);
                })
                .catch(() => {
                  localStorage.clear();
                  next();
                });
            });
        } else {
          next();
        }  
      }
    })
});

export default router;