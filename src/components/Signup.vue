<template>
  <div class="center-all">
    <div class="block-form1">
      <form @submit.prevent="handleSignup">
        <h1 class="text-form text-center">Créer un compte</h1>
        <div class="form-group-c">
          <label for="email">Email</label>
          <input
            type="email"
            id="email"
            class="form-control"
            v-model="email"
            placeholder="Entrez votre adresse email"
            required
          />
          <p class="info-text">
            Deux comptes ne peuvent pas être créés avec la même adresse email.
          </p>
        </div>
        <div class="form-group-c">
          <label for="username">Nom d'utilisateur</label>
          <input
            type="text"
            id="username"
            class="form-control"
            v-model="username"
            placeholder="Choisissez un nom d'utilisateur"
            required
          />
        </div>
        <div class="form-group-c">
          <label for="password">Mot de passe</label>
            <div class="password-input-wrapper">
              <input
                :type="showPassword ? 'text' : 'password'"
                class="form-control password-input"
                id="password"
                v-model="password"
            placeholder="Créez un mot de passe"
                required
              />
              <button type="button" class="toggle-password" @click="togglePasswordVisibility">
                <span v-if="showPassword"><span class="material-symbols-outlined color-logo-btn">visibility</span></span>
                <span v-else><span class="material-symbols-outlined color-logo-btn">visibility_off</span></span>
              </button>
            </div>
        </div>
        <div class="form-group-c">
          <label for="role">Rôle</label>
          <select
            id="role"
            class="form-control"
            v-model="role"
            required
          >
            <option value="" disabled>Choisissez un rôle</option>
            <option value="etudiant">Étudiant</option>
            <option value="professeur">Professeur</option>
          </select>
        </div>
        <div v-if="errorMessage" class="size-12 text-center" style="color: red;">
          {{ errorMessage }}
        </div>
        <div class="form-group btn-group">
          <button type="submit" class="btn text-color2" :disabled="isLoading">
            <span v-if="isLoading">Chargement...</span>
            <span v-else>S'inscrire</span>
          </button>
        </div>
        <div class="text-center size-12">
          <a href="/login">Vous avez déjà un compte ? Connectez-vous</a>
        </div>
      </form>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "PageSignup",
  data() {
    return {
      email: "",
      username: "",
      password: "",
      role: "",
      showPassword: false,
      errorMessage: null,
      isLoading: false,
    };
  },
  methods: {
    togglePasswordVisibility() {
      this.showPassword = !this.showPassword;
    },
    async handleSignup() {
      this.errorMessage = null;
      this.isLoading = true;
      try {
        const response = await axios.post(`${process.env.VUE_APP_API_URL}/auth/register`, {
          email: this.email,
          username: this.username,
          password: this.password,
          role: this.role,
        });
        alert(response.data.message);
        this.$router.push("/login");
      } catch (error) {
        if (error.response && error.response.data) {
          this.errorMessage = error.response.data.error;
        } else {
          this.errorMessage = "Une erreur est survenue. Veuillez réessayer.";
        }
      } finally {
        this.isLoading = false;
      }
    },
  },
};
</script>
