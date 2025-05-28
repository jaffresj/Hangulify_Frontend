<template>
  <div>
    <div class="center-all">
      <div class="block-form1">
        <form @submit.prevent="step === 1 ? handleLogin() : handletwofa()">
          <h1 class="text-form text-center">{{ $t('loginPage.title') }}</h1>
          <div v-if="step === 1">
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
          </div>
          <div v-else>
            <div class="form-group-c">
              <label for="twoFactorCode">{{ $t('loginPage.twofaCodeLabel') }}</label>
              <input
                type="text"
                id="twoFactorCode"
                class="form-control"
                v-model="twoFactorCode"
                :placeholder="$t('loginPage.twofaCodePlaceholder')"
                required
              />
            </div>
            <p v-if="twoFactorMethod === 'email'" class="size-12 text-center">
              {{ $t('loginPage.twofaEmailSent') }}
            </p>
          </div>

          <div v-if="errorMessage" class="size-12 text-center" style="color: red;">
            {{ errorMessage }}
          </div>
          <div class="form-group btn-group">
            <button type="submit" class="btn text-color2" :disabled="isLoading">
              <span v-if="isLoading">
                {{ step === 1 ? $t('loginPage.loadingText') : $t('loginPage.verifyingText') }}
              </span>
              <span v-else>
                {{ step === 1 ? $t('loginPage.loginButton') : $t('loginPage.verifytwofaButton') }}
              </span>
            </button>
            <button
              v-if="step === 1"
              type="button"
              class="btn btn-secondary"
              @click="goToSignup"
              :disabled="isLoading"
            >
              {{ $t('loginPage.signupButton') }}
            </button>
          </div>
          <div v-if="step === 1" class="text-center size-12">
            <a class="form-link" href="forgotPassword">{{ $t('loginPage.forgotPassword') }}</a>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { ref } from "vue";
import { useI18n } from "vue-i18n";
import { useRouter } from "vue-router";
import { useUserStore } from "@/stores/userStore";

export default {
  name: "PageLogin",
  setup() {
    const step = ref(1);
    const email = ref("");
    const password = ref("");
    const twoFactorCode = ref("");
    const twoFactorMethod = ref(null);
    const userId = ref(null);
    const showPassword = ref(false);
    const errorMessage = ref(null);
    const isLoading = ref(false);

    const { locale } = useI18n();
    const router = useRouter();
    const userStore = useUserStore();

    const togglePasswordVisibility = () => {
      showPassword.value = !showPassword.value;
    };

    const handleLogin = async () => {
      errorMessage.value = null;
      isLoading.value = true;
      try {
        const res = await axios.post(
          `${process.env.VUE_APP_API_URL}/auth/login`,
          {
            email: email.value,
            password: password.value,
            lang: locale.value,
          },
          { withCredentials: true }
        );
        if (res.data.twoFactor) {
          twoFactorMethod.value = res.data.twoFactor;
          userId.value = res.data.userId;
          step.value = 2;
        } else {
          await onSuccess(res.data.token);
        }
      } catch (err) {
        errorMessage.value =
          err.response?.data?.error || "Une erreur est survenue. Veuillez réessayer.";
      } finally {
        isLoading.value = false;
      }
    };

    const handletwofa = async () => {
      errorMessage.value = null;
      isLoading.value = true;
      try {
        const payloadCode = twoFactorCode.value.replace(/\s+/g, '');
        const res = await axios.post(
          `${process.env.VUE_APP_API_URL}/auth/verify-2fa`,
          {
            userId: userId.value,
            code: payloadCode,
          },
          { withCredentials: true }
        );
        await onSuccess(res.data.token);
      } catch (err) {
        errorMessage.value =
          err.response?.data?.error || "Le code 2fa est invalide ou expiré.";
      } finally {
        isLoading.value = false;
      }
    };

    const onSuccess = async (token) => {
      await userStore.setToken(token);
      await userStore.fetchUser();
      const redirect = router.currentRoute.value.query.redirect || "/";
      router.push(redirect);
    };

    const goToSignup = () => {
      router.push("/signup");
    };

    return {
      step,
      email,
      password,
      twoFactorCode,
      twoFactorMethod,
      showPassword,
      errorMessage,
      isLoading,
      togglePasswordVisibility,
      handleLogin,
      handletwofa,
      goToSignup,
    };
  },
};
</script>
