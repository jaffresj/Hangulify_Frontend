import { createRouter, createWebHistory } from "vue-router";
import axios from "axios";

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
import CourseExercise from "@/components/CourseExercise.vue";
import StudentHomeworkList from "@/components/StudentHomeworkList.vue";
import StudentSubmitHomework from "@/components/StudentSubmitHomework.vue";

const routes = [
  {
    path: "/",
    name: "Accueil",
    component: Accueil,
    meta: { title: "Hangulify" },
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
  {
    path: "/verify-email",
    name: "VerifyEmail",
    component: VerifyEmail,
    meta: { title: "Hangulify - Vérification email", hideHeader: true },
  },
  {
    path: "/profile",
    name: "Profile",
    component: Profile,
    meta: { title: "Hangulify - Profil", requiresAuth: true },
  },
  {
    path: "/restricted-access",
    name: "RestrictedAccess",
    component: RestrictedAccess,
    meta: { title: "Hangulify - Accès restreint", hideHeader: true },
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
    meta: { title: "Hangulify - Liste des cours" },
  },
  {
    path: "/course/:id",
    name: "CourseDetails",
    component: CourseDetails,
    meta: { title: "Hangulify - Détails du cours" },
  },
  {
    path: "/student-manager",
    name: "StudentManager",
    component: StudentManager,
    meta: { title: "Hangulify - Gestion des étudiants", requiresAuth: true },
  },
  {
    path: "/course-exercise/:id",
    name: "CourseExercise",
    component: CourseExercise,
    meta: { title: "Hangulify - Exercice du cours" },
  },
  {
    path: "/student-homework-list",
    name: "StudentHomeworkList",
    component: StudentHomeworkList,
    meta: { title: "Hangulify - Liste des devoirs", requiresAuth: true },
  },
  {
    path: "/student-submit-homework/:id",
    name: "StudentSubmitHomework",
    component: StudentSubmitHomework,
    meta: { title: "Hangulify - Soumettre devoir", requiresAuth: true },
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
                next({ name: "Login", query: { message: "session-expired", redirect: to.fullPath } });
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
              next({ name: "Login", query: { message: "session-expired", redirect: to.fullPath } });
            });
        });
    }
  } else if ((to.path === "/login" || to.path === "/signup") && token) {
    validateToken()
      .then(() => {
        next("/");
      })
      .catch(() => {
        refreshToken()
          .then((response) => {
            localStorage.setItem("token", response.data.token);
            next("/");
          })
          .catch(() => {
            localStorage.clear();
            next();
          });
      });
  } else {
    next();
  }  
});

export default router;