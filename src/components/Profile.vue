<template>
    <div class="profile-page">
      <h1>Profil Utilisateur</h1>
  
      <div class="profile-section">
        <h2>Informations personnelles</h2>
        <div class="form-group">
          <label for="username">Nom d'utilisateur</label>
          <input
            type="text"
            id="username"
            v-model="username"
            class="form-control password-input"
          />
        </div>
        <div class="form-group">
          <label>Email</label>
          <p>{{ email }}</p>
        </div>
        <button class="btn" @click="updateUsername" :disabled="isUpdating">
          <span v-if="isUpdating">Mise à jour...</span>
          <span v-else>Mettre à jour le nom d'utilisateur</span>
        </button>
      </div>
  
      <div class="profile-section">
        <h2>Changer le mot de passe</h2>
        <div class="form-group">
          <label for="oldPassword">Ancien mot de passe</label>
          <div class="password-input-wrapper">
            <input
              :type="showPassword ? 'text' : 'password'"
              class="form-control password-input"
              id="oldPassword"
              v-model="oldPassword"
              placeholder="Entrez votre ancien mot de passe"
            />
            <button type="button" class="toggle-password" @click="togglePasswordVisibility">
              <span v-if="showPassword"><span class="material-symbols-outlined color-logo-btn">visibility</span></span>
              <span v-else><span class="material-symbols-outlined color-logo-btn">visibility_off</span></span>
            </button>
          </div>
        </div>
        <div class="form-group">
          <label for="newPassword">Nouveau mot de passe</label>
          <div class="password-input-wrapper">
            <input
              :type="showPassword2 ? 'text' : 'password'"
              class="form-control password-input"
              id="newPassword"
              v-model="newPassword"
              placeholder="Entrez votre nouveau mot de passe"
            />
            <button type="button" class="toggle-password" @click="togglePasswordVisibility2">
              <span v-if="showPassword2"><span class="material-symbols-outlined color-logo-btn">visibility</span></span>
              <span v-else><span class="material-symbols-outlined color-logo-btn">visibility_off</span></span>
            </button>
          </div>
        </div>
        <button class="btn" @click="updatePassword" :disabled="isUpdatingPassword">
          <span v-if="isUpdatingPassword">Mise à jour...</span>
          <span v-else>Mettre à jour le mot de passe</span>
        </button>
      </div>
  
      <div v-if="message" class="message" :class="{ error: isError }">
        {{ message }}
      </div>

      <div class="profile-section">
        <h2>Suppression de compte</h2>
        <button class="btn delete-btn" @click="goToDeleteAccount">Supprimer le compte</button>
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
        isUpdating: false,
        isUpdatingPassword: false,
        message: null,
        isError: false,
        showPassword: false,
        showPassword2: false,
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
    },
    methods: {
      togglePasswordVisibility2() {
        this.showPassword2 = !this.showPassword2;
      },
      togglePasswordVisibility() {
        this.showPassword = !this.showPassword;
      },
      async updateUsername() {
        this.message = null;
        this.isError = false;
        this.isUpdating = true;
        try {
          const response = await axios.put(
            `${process.env.VUE_APP_API_URL}/user/update-username`,
            { username: this.username },
            {
              headers: {
                Authorization: `Bearer ${this.userStore.token}`,
              },
            }
          );
          this.message = response.data.message;
          this.isError = false;
          this.userStore.user.username = response.data.username;
        } catch (error) {
          this.message = error.response?.data?.error || "Une erreur est survenue.";
          this.isError = true;
        } finally {
          this.isUpdating = false;
        }
      },
  
      async updatePassword() {
        this.message = null;
        this.isError = false;
        this.isUpdatingPassword = true;
        this.errors = {};
        try {
          const response = await axios.put(
            `${process.env.VUE_APP_API_URL}/user/update-password`,
            {
              oldPassword: this.oldPassword,
              newPassword: this.newPassword,
            },
            {
              headers: {
                Authorization: `Bearer ${this.userStore.token}`,
              },
            }
          );
          this.message = response.data.message;
          this.isError = false;
          this.oldPassword = "";
          this.newPassword = "";
        } catch (error) {
          if (error.response?.data?.errors) {
            this.message = error.response.data.errors[0].msg;
            this.isError = true;
          } else {
            this.message = error.response?.data?.error || "Une erreur est survenue.";
            this.isError = true;
          }
        } finally {
          this.isUpdatingPassword = false;
        }
      },

      goToDeleteAccount() {
        this.$router.push("/delete-account");
      },
    },
  };
  </script>