<template>
  <div class="profile-page">
    <h1 class="text-center">{{ $t('profilePage.title') }}</h1>

    <div class="profile-section">
      <h2>{{ $t('profilePage.personalInfo') }}</h2>
      <div class="form-group">
        <label for="username">{{ $t('profilePage.usernameLabel') }}</label>
        <input
          type="text"
          id="username"
          v-model="username"
          class="form-control password-input"
        />
      </div>
      <div class="form-group">
        <label>{{ $t('profilePage.emailLabel') }}</label>
        <p>{{ email }}</p>
      </div>
      <button class="btn" @click="updateUsername" :disabled="isUpdating">
        <span v-if="isUpdating">{{ $t('profilePage.updating') }}</span>
        <span v-else>{{ $t('profilePage.updateUsernameButton') }}</span>
      </button>
    </div>

    <div class="profile-section">
      <h2>{{ $t('profilePage.twofaSettings') }}</h2>
      <div class="form-group-c">
        <label for="twoFactor">{{ $t('profilePage.twofaMethodLabel') }}</label>
        <select id="twoFactor" v-model="method" class="form-control" v-on:change="resetMethod">
          <option value="none">{{ $t('profilePage.twofaNone') }}</option>
          <option value="email">{{ $t('profilePage.twofaEmail') }}</option>
          <option value="otp">{{ $t('profilePage.twofaOtp') }}</option>
        </select>
      </div>
      <button v-if="defaultMethod != method" class="btn" @click="saveMethod" :disabled="isSavingMethod">
        <span v-if="isSavingMethod">{{ $t('profilePage.saving') }}</span>
        <span v-else>{{ $t('profilePage.save2faButton') }}</span>
      </button>
      <div v-if="method === 'otp' && save" class="mt-3">
        <button v-if="!qrDataUrl" class="btn" @click="generateQr" :disabled="isGeneratingQr">
          <span v-if="isGeneratingQr">{{ $t('profilePage.generatingQr') }}</span>
          <span v-else>{{ $t('profilePage.getQrCodeButton') }}</span>
        </button>
        <div v-if="qrDataUrl" class="qr-container">
          <p>{{ $t('profilePage.scanQrInstruction') }}</p>
          <img :src="qrDataUrl" alt="QR Code 2FA" />
        </div>
      </div>
    </div>

    <div class="profile-section">
      <h2>{{ $t('profilePage.changePassword') }}</h2>
      <div class="form-group">
        <label for="oldPassword">{{ $t('profilePage.oldPasswordLabel') }}</label>
        <div class="password-input-wrapper">
          <input
            :type="showPassword ? 'text' : 'password'"
            class="form-control password-input"
            id="oldPassword"
            v-model="oldPassword"
            :placeholder="$t('profilePage.oldPasswordPlaceholder')"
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
      <div class="form-group">
        <label for="newPassword">{{ $t('profilePage.newPasswordLabel') }}</label>
        <div class="password-input-wrapper">
          <input
            :type="showPassword2 ? 'text' : 'password'"
            class="form-control password-input"
            id="newPassword"
            v-model="newPassword"
            :placeholder="$t('profilePage.newPasswordPlaceholder')"
          />
          <button type="button" class="toggle-password" @click="togglePasswordVisibility2">
            <span v-if="showPassword2">
              <span class="material-symbols-outlined color-logo-btn">visibility</span>
            </span>
            <span v-else>
              <span class="material-symbols-outlined color-logo-btn">visibility_off</span>
            </span>
          </button>
        </div>
      </div>
      <button class="btn" @click="updatePassword" :disabled="isUpdatingPassword">
        <span v-if="isUpdatingPassword">{{ $t('profilePage.updating') }}</span>
        <span v-else>{{ $t('profilePage.updatePasswordButton') }}</span>
      </button>
    </div>

    <div v-if="message" class="message" :class="{ error: isError }">
      {{ message }}
    </div>

    <div class="profile-section">
      <h2>{{ $t('profilePage.accountDeletion') }}</h2>
      <button class="btn delete-btn" @click="goToDeleteAccount">
        {{ $t('profilePage.deleteAccountButton') }}
      </button>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import { useUserStore } from "@/stores/userStore";

export default {
  name: "ProfilePage",
  data() {
    return {
      username: "",
      email: "",
      oldPassword: "",
      newPassword: "",
      method: 'none',
      defaultMethod: 'none',
      qrDataUrl: null,
      isUpdating: false,
      isUpdatingPassword: false,
      isSavingMethod: false,
      isGeneratingQr: false,
      message: null,
      isError: false,
      showPassword: false,
      showPassword2: false,
      save: true
    };
  },
  computed: {
    userStore() {
      return useUserStore();
    },
  },
  async created() {
    this.username = this.userStore.user?.username || "";
    this.email = this.userStore.user?.email || "";
    try {
      const res = await axios.get(`${process.env.VUE_APP_API_URL}/user/2fa-method`, {
        headers: { Authorization: `Bearer ${this.userStore.token}` }
      });
      this.method = res.data.method;
      this.defaultMethod = res.data.method;
    } catch (e) {
      console.error('Failed to load 2FA method', e);
    }
  },
  methods: {
    resetMethod() {
      this.qrDataUrl = null;
      this.save = false;
    },
    togglePasswordVisibility() {
      this.showPassword = !this.showPassword;
    },
    togglePasswordVisibility2() {
      this.showPassword2 = !this.showPassword2;
    },
    async updateUsername() {
      this.resetMessage(); this.isUpdating = true;
      try {
        const { data } = await axios.put(
          `${process.env.VUE_APP_API_URL}/user/update-username`,
          { username: this.username },
          { headers: { Authorization: `Bearer ${this.userStore.token}` } }
        );
        this.setMessage(data.message, false);
        this.userStore.user.username = data.username;
      } catch (err) {
        this.setMessage(err.response?.data?.error || 'Une erreur est survenue.', true);
      } finally { this.isUpdating = false; }
    },
    async updatePassword() {
      this.resetMessage(); this.isUpdatingPassword = true;
      try {
        const { data } = await axios.put(
          `${process.env.VUE_APP_API_URL}/user/update-password`,
          { oldPassword: this.oldPassword, newPassword: this.newPassword },
          { headers: { Authorization: `Bearer ${this.userStore.token}` } }
        );
        this.setMessage(data.message, false);
        this.oldPassword = this.newPassword = '';
      } catch (err) {
        const msg = err.response?.data?.errors
          ? err.response.data.errors[0].msg
          : err.response?.data?.error || 'Une erreur est survenue.';
        this.setMessage(msg, true);
      } finally { this.isUpdatingPassword = false; }
    },
    async saveMethod() {
      if (this.method === this.defaultMethod) return;
      this.resetMessage(); this.isSavingMethod = true;
      try {
        await axios.post(
          `${process.env.VUE_APP_API_URL}/user/set-2fa-method`,
          { method: this.method },
          { headers: { Authorization: `Bearer ${this.userStore.token}` } }
        );
        this.setMessage(this.$t('profilePage.oktwofa'), false);
        this.defaultMethod = this.method;
        this.save = true;
        if (this.method !== 'otp') this.qrDataUrl = null;
      } catch (err) {
        this.setMessage(err.response?.data?.error || this.$t('profilePage.errortwofa'), true);
      } finally { this.isSavingMethod = false; }
    },
    async generateQr() {
      this.isGeneratingQr = true;
      try {
        const { data } = await axios.post(
          `${process.env.VUE_APP_API_URL}/user/enable-otp-2fa`,
          {},
          { headers: { Authorization: `Bearer ${this.userStore.token}` } }
        );
        this.qrDataUrl = data.qrDataUrl;
      } catch (e) {
        this.setMessage(this.$t('profilePage.qrError'), true);
      } finally { this.isGeneratingQr = false; }
    },
    goToDeleteAccount() {
      this.$router.push("/delete-account");
    },
    resetMessage() {
      this.message = null; this.isError = false;
    },
    setMessage(msg, error) {
      this.message = msg; this.isError = error;
    }
  }
};
</script>

<style scoped>
h2 { margin-top: 20px; margin-bottom: 10px; }
.message { margin-top: 20px; padding: 10px; border-radius: 5px; }
.qr-container { margin-top: 10px; text-align: center; }
.qr-container img { max-width: 200px; }
</style>
