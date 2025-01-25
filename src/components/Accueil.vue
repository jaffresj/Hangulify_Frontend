<template>
  <div>
    <div v-if="isLoading" class="loading-container">
      <p>Chargement...</p>
    </div>
    <div v-else>
      <h1>Bienvenue sur la page d'accueil</h1>
      <p v-if="isLoggedIn">Bonjour {{ user?.username }}, bienvenue !</p>
      <p v-else>Connectez-vous pour accéder à toutes les fonctionnalités.</p>
      <p v-if="user?.role === 'admin' || user?.role === 'superAdmin'">Vous êtes administrateur.</p>
      <p v-else-if="user?.role === 'etudiant'">Bienvenue etudiant.</p>
      <p v-else-if="user?.role === 'professeur'">Bienvenue professeur.</p>
      <p v-else>Bienvenue visiteur.</p>
    </div>
  </div>
</template>

<script>
import { useUserStore } from "@/stores/userStore";

export default {
  name: "PageAccueil",
  computed: {
    isLoggedIn() {
      return this.userStore.token && this.userStore.user;
    },
    user() {
      return this.userStore.user;
    },
    isLoading() {
      return this.userStore.isLoading;
    },
  },
  methods: {
    async handleLogout() {
      await this.userStore.logout();
      this.$router.push("/login");
    },
  },
  created() {
    if (this.userStore.token) {
      this.userStore.fetchUser();
    }
  },
  setup() {
    const userStore = useUserStore();
    return { userStore };
  },
};
</script>