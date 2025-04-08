<template>
  <header class="header">
    <router-link to="/" class="logo-link">
      <img src="/favicon.ico" :alt="$t('header.siteLogoAlt')" class="logo" />
      <span class="site-name">Hangulify</span>
    </router-link>

    <nav :class="'nav mobile-menu' + (mobileMenuOpen ? ' open' : '')">
      <button @click="toggleMobileMenu" class="menu-close-btn">
        <span class="material-symbols-outlined">close</span>
      </button>
      <ul>
        <li><router-link to="/about" @click="mobileMenuOpen = false">{{ $t('header.about') }}</router-link></li>
        <li><router-link to="/courses-list" @click="mobileMenuOpen = false">{{ $t('header.courseList') }}</router-link></li>
        <li><router-link to="/patch-notes" @click="mobileMenuOpen = false">{{ $t('patchNotes.title') }}</router-link></li>
        <li v-if="user?.role === 'professeur'">
          <router-link to="/professeur-dashboard" @click="mobileMenuOpen = false">{{ $t('header.teacherDashboard') }}</router-link>
        </li>
        <li v-if="user?.role === 'etudiant'">
          <router-link to="/student-homework-list" @click="mobileMenuOpen = false">{{ $t('header.studentHomeworkList') }}</router-link>
        </li>
        <li v-if="user?.role === 'admin' || user?.role === 'superAdmin'">
          <router-link to="/admin-dashboard" @click="mobileMenuOpen = false">{{ $t('header.adminDashboard') }}</router-link>
        </li>
        <li>
          <select class="language-select" :value="currentLocale" @change="updateLocale($event.target.value)">
            <option 
              v-for="lang in supportedLanguages" 
              :key="lang" 
              :value="lang">
              <span v-if="lang == 'fr'">Français</span>
              <span v-if="lang == 'en'">English</span>
              <span v-if="lang == 'kr'">한국어</span>
            </option>
          </select>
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
        <button @click="goToLogin" class="btn-hearder text-color2">{{ $t('header.login') }}</button>
        <button @click="goToSignup" class="btn-hearder text-color2">{{ $t('header.signup') }}</button>
      </div>
      <div v-else class="user-menu">
        <button @click="toggleMenu" class="btn-user-menu">
          <span class="material-symbols-outlined">person</span>
        </button>
        <div v-if="menuOpen" class="dropdown-menu">
          <button @click="goToProfile" class="dropdown-item">{{ $t('header.profile') }}</button>
          <button @click="handleLogout" class="dropdown-item">{{ $t('header.logout') }}</button>
        </div>
      </div>
    </div>
  </header>
</template>

<script>
import { ref, computed } from "vue";
import { useUserStore } from "@/stores/userStore";
import { useI18n } from "vue-i18n";
import messages from "@/i18n/messages";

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

    const { locale } = useI18n();

    const supportedLanguages = Object.keys(messages);

    const currentLocale = ref(locale.value);
 
    const updateLocale = (newLocale) => {
      currentLocale.value = newLocale;
      locale.value = newLocale;
      localStorage.setItem("locale", newLocale);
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
      currentLocale,
      supportedLanguages,
      updateLocale
    };
  },
};
</script>

<style scoped>
.ffx-wrap {
  flex-wrap: wrap;
}
.language-select {
  background-color: var(--background-color);
  border: none;
  border-radius: 5px;
  color: var(--text-color);
  cursor: pointer;
}
</style>
