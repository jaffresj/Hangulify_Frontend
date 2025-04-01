<template>
  <div>
    <div class="center-all">
      <div class="block-form1">
        <form @submit.prevent="handleLogin">
          <h1 class="text-form text-center">{{ $t('loginPage.title') }}</h1>
          <div class="form-group-c">
            <label for="email">{{ $t('loginPage.emailLabel') }}</label>
            <input
              type="email"
              class="form-control"
              id="email"
              v-model="email"
              :placeholder="$t('loginPage.emailPlaceholder')"
              required
            />
          </div>
          <div class="form-group-c">
            <label for="password">{{ $t('loginPage.passwordLabel') }}</label>
            <div class="password-input-wrapper">
              <input
                :type="showPassword ? 'text' : 'password'"
                class="form-control password-input"
                id="password"
                v-model="password"
                :placeholder="$t('loginPage.passwordPlaceholder')"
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
          <div v-if="errorMessage" class="size-12 text-center" style="color: red;">
            {{ errorMessage }}
          </div>
          <div class="form-group btn-group">
            <button type="submit" class="btn text-color2" :disabled="isLoading">
              <span v-if="isLoading">{{ $t('loginPage.loadingText') }}</span>
              <span v-else>{{ $t('loginPage.loginButton') }}</span>
            </button>
            <button
              type="button"
              class="btn btn-secondary"
              @click="goToSignup"
              :disabled="isLoading"
            >
              {{ $t('loginPage.signupButton') }}
            </button>
          </div>
          <div class="text-center size-12">
            <a class="form-link" href="forgotPassword">{{ $t('loginPage.forgotPassword') }}</a>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { useUserStore } from "@/stores/userStore";

export default {
  name: "PageLogin",
  data() {
    return {
      email: "",
      password: "",
      showPassword: false,
      errorMessage: null,
      isLoading: false,
    };
  },
  methods: {
    togglePasswordVisibility() {
      this.showPassword = !this.showPassword;
    },
    async handleLogin() {
      this.isLoading = true;
      try {
        const response = await axios.post(`${process.env.VUE_APP_API_URL}/auth/login`, {
          email: this.email,
          password: this.password,
        },
        { withCredentials: true }
      );
        await this.userStore.setToken(response.data.token);

        await this.userStore.fetchUser();

        const redirect = this.$route.query.redirect || "/";
        this.$router.push(redirect);
      } catch (error) {
        this.errorMessage = "Échec de la connexion. Veuillez vérifier vos identifiants.";
      } finally {
        this.isLoading = false;
      }
    },
    goToSignup() {
      this.$router.push("/signup");
    },
  },
  setup() {
    const userStore = useUserStore();
    return { userStore };
  },
};
</script>