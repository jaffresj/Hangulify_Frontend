<template>
  <div class="center-all">
    <div class="block-form1">
      <form @submit.prevent="handleResetPassword">
        <h1 class="text-form text-center">{{ $t('resetPasswordPage.title') }}</h1>
  
        <div v-if="!tokenNotValid" class="form-group-c">
          <label for="newPassword">{{ $t('resetPasswordPage.newPasswordLabel') }}</label>
          <div class="password-input-wrapper">
            <input
              :type="showPassword ? 'text' : 'password'"
              class="form-control password-input"
              id="newPassword"
              v-model="newPassword"
              :placeholder="$t('resetPasswordPage.newPasswordPlaceholder')"
              required
            />
            <button type="button" class="toggle-password" @click="togglePasswordVisibility">
              <span v-if="showPassword">
                <span class="material-symbols-outlined color-logo-btn">visibility</span>
              </span>
              <span v-else>
                <span class="material-symbols-outlined color-logo-btn">visibility_off</span>
              </span>
            </button>
          </div>
        </div>
  
        <div v-if="message" class="size-12 text-center" :style="{ color: messageColor }">
          {{ message }}
        </div>
  
        <div v-if="!tokenNotValid" class="form-group btn-group">
          <button type="submit" class="btn text-color2" :disabled="isLoading">
            <span v-if="isLoading">{{ $t('resetPasswordPage.loadingText') }}</span>
            <span v-else>{{ $t('resetPasswordPage.resetButton') }}</span>
          </button>
        </div>

        <div class="text-center size-12">
          <a class="form-link" href="/login">{{ $t('resetPasswordPage.backToLogin') }}</a>
        </div>
      </form>
    </div>
  </div>
</template>
  
  <script>
  import axios from "axios";
  import { ref, onMounted } from "vue";
  import { useRouter } from "vue-router";
  
  export default {
    name: "ResetPassword",
    data() {
      return {
        showPassword: false,
      };
    },
    methods: {
      togglePasswordVisibility() {
        this.showPassword = !this.showPassword;
      },
    },
    setup() {
      const newPassword = ref("");
      const message = ref(null);
      const tokenNotValid = ref(null);
      const messageColor = ref("red");
      const token = ref(null);
      const isLoading = ref(false);
      const router = useRouter();
  
      onMounted(() => {
        token.value = new URLSearchParams(window.location.search).get("token");
        if (!token.value) {
          message.value = "Lien de réinitialisation invalide ou manquant.";
          tokenNotValid.value = true;
          messageColor.value = "red";
        }
      });
  
      const handleResetPassword = async () => {
        if (!token.value) {
          message.value = "Lien de réinitialisation invalide ou expiré.";
          return;
        }

        isLoading.value = true;
  
        message.value = null;
        try {
          const response = await axios.post(`${process.env.VUE_APP_API_URL}/user/reset-password`, {
            token: token.value,
            newPassword: newPassword.value,
          });
          message.value = response.data.message;
          messageColor.value = "green";

          setTimeout(() => {
            router.push("/login");
          }, 2000);
        } catch (error) {
          if (error.response && error.response.data) {
            message.value = error.response.data.error;
          } else {
            message.value = "Une erreur est survenue. Veuillez réessayer.";
          }
          messageColor.value = "red";
        } finally {
          isLoading.value = false;
        }
      };
  
      return {
        newPassword,
        message,
        tokenNotValid, 
        messageColor,
        handleResetPassword,
        isLoading,
      };
    },
  };
  </script>