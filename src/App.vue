<template>
  <div id="app">
    <p v-if="message" class="error-message">{{ message }}</p>
    <div v-else>
      <Header v-if="!$route.meta.hideHeader" />
      <TopHeaderLow v-else />
      <router-view />
    </div>
  </div>
</template>

<script>
import axios from "axios";
import Header from "./components/Header.vue";
import TopHeaderLow from "./components/TopHeaderLow.vue";
import { useUserStore } from "@/stores/userStore";

export default {
  name: "App",
  components: {
    Header,
    TopHeaderLow,
  },
  data() {
    return {
      message: null,
      apiUnavailable: false,
    };
  },
  async mounted() {
    await this.checkApiStatus();

    if (!this.apiUnavailable && this.$route.query.message === "session-expired") {
      this.message = "Votre session a expiré. Veuillez vous reconnecter.";
    }
  },
  watch: {
    async $route(to) {
      await this.checkApiStatus();

      if (!this.apiUnavailable && to.query.message === "session-expired") {
        this.message = "Votre session a expiré. Veuillez vous reconnecter.";
      } else {
        this.message = null;
      }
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
        } else if (error.response.status === 401) {
          this.message = "Votre session a expiré. Veuillez vous reconnecter.";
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
