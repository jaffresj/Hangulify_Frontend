<template>
  <header class="header">
    <router-link to="/" class="logo-link">
      <img src="/favicon.ico" alt="Logo du site" class="logo" />
      <span class="site-name">Hangulify</span>
    </router-link>

    <nav :class="'nav mobile-menu' + (mobileMenuOpen ? ' open' : '')">
      <button @click="toggleMobileMenu" class="menu-close-btn">
        <span class="material-symbols-outlined">close</span>
      </button>
      <ul>
        <li><router-link to="/about">À propos</router-link></li>
        <li><router-link to="/courses-list">Liste cours</router-link></li>
        <li v-if="user?.role === 'professeur'">
          <router-link to="/professeur-dashboard">Tableau de bord</router-link>
        </li>
        <li v-if="user?.role === 'etudiant'">
          <router-link to="/student-homework-list">List devoirs</router-link>
        </li>
        <li v-if="user?.role === 'admin' || user?.role === 'superAdmin'">
          <router-link to="/admin-dashboard">Tableau de bord</router-link>
        </li>
      </ul>
    </nav>

    <div class="bloch3-options">
      <button @click="toggleMobileMenu" class="menu-toggle-btn">
        <span class="material-symbols-outlined">
          {{ mobileMenuOpen ? "close" : "menu" }}
        </span>
      </button>
      <div class="auth-container ffx-wrap" v-if="!isLoggedIn">
        <button @click="goToLogin" class="btn-hearder text-color2">Login</button>
        <button @click="goToSignup" class="btn-hearder text-color2">Signup</button>
      </div>
      <div v-else class="user-menu">
        <button @click="toggleMenu" class="btn-user-menu">
          <span class="material-symbols-outlined">person</span>
        </button>
        <div v-if="menuOpen" class="dropdown-menu">
          <button @click="goToProfile" class="dropdown-item">Profile</button>
          <button @click="handleLogout" class="dropdown-item">Se déconnecter</button>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
import { ref, computed } from "vue";
import { useUserStore } from "@/stores/userStore";

export default {
  name: "ComposantHeader",
  computed: {
    user() {
      return this.userStore.user;
    },
  },
  setup() {
    const userStore = useUserStore();
    const menuOpen = ref(false);
    const mobileMenuOpen = ref(false);

    const isLoggedIn = computed(() => userStore.token && userStore.user);

    const toggleMenu = () => {
      menuOpen.value = !menuOpen.value;
    };

    const toggleMobileMenu = () => {
      mobileMenuOpen.value = !mobileMenuOpen.value;
    };

    const handleLogout = async () => {
      await userStore.logout();
      menuOpen.value = false;
      mobileMenuOpen.value = false;
      window.location.href = "/login";
    };

    const goToProfile = () => {
      window.location.href = "/profile";
    };

    const goToLogin = () => {
      window.location.href = "/login";
    };

    const goToSignup = () => {
      window.location.href = "/signup";
    };

    return {
      isLoggedIn,
      menuOpen,
      mobileMenuOpen,
      toggleMenu,
      toggleMobileMenu,
      handleLogout,
      goToLogin,
      goToSignup,
      goToProfile,
      userStore,
    };
  },
};
</script>

<style scoped>
.ffx-wrap {
  flex-wrap: wrap;
}
</style>
