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
import Header from "./components/Header.vue";
import TopHeaderLow from "./components/TopHeaderLow.vue";
export default {
  name: 'App',
  components: {
    Header,
    TopHeaderLow,
  },
  data() {
    return {
      message: null,
    };
  },
  mounted() {
    if (this.$route.query.message === "session-expired") {
      this.message = "Votre session a expiré. Veuillez vous reconnecter.";
    }
  },
  watch: {
    $route(to) {
      if (to.query.message === "session-expired") {
        this.message = "Votre session a expiré. Veuillez vous reconnecter.";
      } else {
        this.message = null;
      }
    },
  },
};
</script>
