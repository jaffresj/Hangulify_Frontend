<template>
  <div class="center-all">
    <div class="block-form1">
      <form @submit.prevent="handleSignup">
        <h1 class="text-form text-center">{{ $t('signupPage.title') }}</h1>
        <div class="form-group-c">
          <label for="email">{{ $t('signupPage.emailLabel') }}</label>
          <input
            type="email"
            id="email"
            class="form-control"
            v-model="email"
            :placeholder="$t('signupPage.emailPlaceholder')"
            required
          />
          <p class="info-text">
            {{ $t('signupPage.emailInfo') }}
          </p>
        </div>
        <div class="form-group-c">
          <label for="username">{{ $t('signupPage.usernameLabel') }}</label>
          <input
            type="text"
            id="username"
            class="form-control"
            v-model="username"
            :placeholder="$t('signupPage.usernamePlaceholder')"
            required
          />
        </div>
        <div class="form-group-c">
          <label for="password">{{ $t('signupPage.passwordLabel') }}</label>
          <div class="password-input-wrapper">
            <input
              :type="showPassword ? 'text' : 'password'"
              class="form-control password-input"
              id="password"
              v-model="password"
              :placeholder="$t('signupPage.passwordPlaceholder')"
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
        <div class="form-group-c">
          <label for="role">{{ $t('signupPage.roleLabel') }}</label>
          <select
            id="role"
            class="form-control"
            v-model="role"
            required
          >
            <option value="" disabled>{{ $t('signupPage.roleDefault') }}</option>
            <option value="etudiant">{{ $t('signupPage.roleStudent') }}</option>
            <option value="professeur">{{ $t('signupPage.roleTeacher') }}</option>
          </select>
        </div>
        <div v-if="errorMessage" class="size-12 text-center" style="color: red;">
          {{ errorMessage }}
        </div>
        <div class="form-group btn-group">
          <button type="submit" class="btn text-color2" :disabled="isLoading">
            <span v-if="isLoading">{{ $t('signupPage.loadingText') }}</span>
            <span v-else>{{ $t('signupPage.signupButton') }}</span>
          </button>
        </div>
        <div class="text-center size-12">
          <a href="/login">{{ $t('signupPage.alreadyHaveAccount') }}</a>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";

export default {
  name: "PageSignup",
  setup() {
    const { locale } = useI18n();
    const router = useRouter();

    const email = ref("");
    const username = ref("");
    const password = ref("");
    const role = ref("");
    const showPassword = ref(false);
    const errorMessage = ref(null);
    const isLoading = ref(false);

    const togglePasswordVisibility = () => {
      showPassword.value = !showPassword.value;
    };

    const handleSignup = async () => {
      errorMessage.value = null;
      isLoading.value = true;
      try {
        const response = await axios.post(`${process.env.VUE_APP_API_URL}/auth/register`, {
          email: email.value,
          username: username.value,
          password: password.value,
          role: role.value,
          lang: locale.value,
        });
        alert(response.data.message);
        router.push("/login");
      } catch (error) {
        if (error.response && error.response.data) {
          errorMessage.value = error.response.data.error;
        } else {
          errorMessage.value = "Une erreur est survenue. Veuillez réessayer.";
        }
      } finally {
        isLoading.value = false;
      }
    };

    return {
      email,
      username,
      password,
      role,
      showPassword,
      errorMessage,
      isLoading,
      togglePasswordVisibility,
      handleSignup,
    };
  },
};
</script>
