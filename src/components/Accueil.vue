<template>
  <div class="home-page">
    <div v-if="isLoading" class="loading-container">
      <p>{{ $t('homePage.loading') }}</p>
    </div>

    <div v-else>
      <div v-if="isLoggedIn" class="welcome-block">
        <h1 class="text-center">{{ $t('homePage.welcomeTitle', { username: user?.username }) }}</h1>
        <p class="text-center">
          {{ $t('homePage.loggedInText', { role: user?.role }) }}
        </p>
      </div>

      <div v-else class="visitor-block">
        <h1 class="text-center">{{ $t('homePage.visitorTitle') }}</h1>
        <p class="text-center">{{ $t('homePage.visitorText') }}</p>
      </div>

      <div class="info-section">
        <h2>{{ $t('homePage.infoTitle') }}</h2>
        <ul>
          <li>{{ $t('homePage.infoListItem1') }}</li>
          <li>{{ $t('homePage.infoListItem2') }}</li>
        </ul>
      </div>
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

<style scoped>
.home-page {
  padding: 30px;
  color: var(--text-color);
  background-color: var(--background-color);
}

.text-center {
  text-align: center;
}

.welcome-block,
.visitor-block {
  background-color: var(--background-color);
  padding: 30px;
  border-radius: 10px;
  box-shadow: 0 6px 5px var(--box-shadow);
  margin-bottom: 40px;
}

.info-section {
  padding: 20px;
  background-color: var(--background-color);
  border-radius: 10px;
  box-shadow: 0 6px 5px var(--box-shadow);
}

.info-section h2 {
  margin-bottom: 20px;
}

.info-section ul {
  list-style: none;
  padding-left: 0;
  line-height: 1.8;
}
</style>