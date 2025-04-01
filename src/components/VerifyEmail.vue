<template>
  <div>
    <div class="center-all">
      <div class="block-form1">
        <h1 class="text-form text-center">{{ $t('accountVerification.title') }}</h1>
        <div v-if="message" class="size-12 text-center" :style="{ color: messageColor }">
          {{ message }}
        </div>
        <div v-if="!message" class="loader">
          <p>{{ $t('accountVerification.verifying') }}</p>
        </div>
        <div class="text-center size-12">
          <a class="form-link" href="/login">{{ $t('accountVerification.backToLogin') }}</a>
        </div>
      </div>
    </div>
  </div>
</template>

  <script>
  import axios from "axios";
  
  export default {
    name: "VerifyEmail",
    data() {
      return {
        message: null,
        messageColor: "red",
      };
    },
    async created() {
      const token = new URLSearchParams(window.location.search).get("token");
      if (!token) {
        this.message = "Token manquant ou invalide.";
        return;
      }
  
      try {
        const response = await axios.get(`${process.env.VUE_APP_API_URL}/auth/verify-email`, {
          params: { token },
        });
        this.message = response.data.message;
        this.messageColor = "green";
      } catch (error) {
        if (error.response && error.response.data) {
          this.message = error.response.data.error;
        } else {
          this.message = "Une erreur est survenue. Veuillez réessayer.";
        }
        this.messageColor = "red";
      }
    },
  };
  </script>