<template>
  <div>
    <div class="center-all">
      <div class="block-form1">
        <form @submit.prevent="handleForgotPassword">
          <h1 class="text-form text-center">{{ $t('forgotPasswordPage.title') }}</h1>
          <div class="form-group-c">
            <label for="email">{{ $t('forgotPasswordPage.emailLabel') }}</label>
            <input
              type="email"
              id="email"
              class="form-control"
              v-model="email"
              :placeholder="$t('forgotPasswordPage.emailPlaceholder')"
              required
            />
          </div>
          <p class="info-text">
            {{ $t('forgotPasswordPage.infoText') }}
          </p>
          <div v-if="message" class="size-12 text-center" :style="{ color: messageColor }">
            {{ message }}
          </div>
          <div class="form-group btn-group">
            <button type="submit" class="btn text-color2" :disabled="isLoading">
              <span v-if="isLoading">{{ $t('forgotPasswordPage.loadingText') }}</span>
              <span v-else>{{ $t('forgotPasswordPage.sendButton') }}</span>
            </button>
          </div>
          <div class="text-center size-12">
            <a class="form-link" href="/login">{{ $t('forgotPasswordPage.backToLogin') }}</a>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>
  
  <script>
  import axios from "axios";
  
  export default {
    name: "ForgotPassword",
    data() {
      return {
        email: "",
        message: null,
        messageColor: "red",
        isLoading: false,
      };
    },
    methods: {
      async handleForgotPassword() {
        this.message = null;
        this.isLoading = true;
        try {
          const response = await axios.post(`${process.env.VUE_APP_API_URL}/user/forgot-password`, {
            email: this.email,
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
        } finally {
          this.isLoading = false;
        }
      },
    },
  };
  </script>