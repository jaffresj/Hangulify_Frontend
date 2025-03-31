<template>
  <div id="app">
    <p v-if="message" class="error-message">{{ message }}</p>
    <div v-else class="container">
      <Header v-if="!$route.meta.hideHeader" />
      <TopHeaderLow v-else />
      <!-- Conteneur principal pour le contenu -->
      <div :class="!$route.meta.hideHeader ? 'main-content' : ''">
        <router-view :class="!$route.meta.hideHeader ? 'main-step header-sub' : ''" />
      </div>
      <Footer v-if="$route.meta.footer" />
    </div>
  </div>
</template>

<script>
import axios from "axios";
import Header from "./components/Header.vue";
import TopHeaderLow from "./components/TopHeaderLow.vue";
import { useUserStore } from "@/stores/userStore";
import Footer from "@/components/Footer.vue";

export default {
  name: "App",
  components: {
    Header,
    TopHeaderLow,
    Footer,
  },
  data() {
    return {
      message: null,
      apiUnavailable: false,
    };
  },
  async mounted() {
    await this.checkApiStatus();
  },
  watch: {
    async $route() {
      await this.checkApiStatus();
    },
  },
  methods: {
    async checkApiStatus() {
      this.userStore.loading();
      try {
        await axios.get(`${process.env.VUE_APP_API_URL}`, { withCredentials: true });
        this.apiUnavailable = false;
      } catch (error) {
        if (!error.response) {
          this.apiUnavailable = true;
          this.message = "Le serveur est indisponible. Veuillez réessayer plus tard.";
        } else {
          this.message = "Une erreur est survenue. Veuillez réessayer.";
        }
        console.error(this.apiUnavailable);
      }
      this.userStore.loading();
    },
  },
  setup() {
    const userStore = useUserStore();
    return { userStore };
  },
};
</script>

<style scoped>
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;   
  margin-bottom: 90px;
}

.header-sub {
  margin-top: 80px !important;
}
</style>
