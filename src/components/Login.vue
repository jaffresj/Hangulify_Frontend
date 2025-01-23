<template>
  <div>
    <div class="center-all">
      <div class="block-form1">
        <form @submit.prevent="handleLogin">
          <h1 class="text-form">Connexion</h1>
          <div class="form-group-c">
            <label for="email">Email</label>
            <input
              type="email"
              class="form-control"
              id="email"
              v-model="email"
              required
            />
          </div>
          <div class="form-group-c">
            <label for="password">Mot de passe</label>
            <input
              type="password"
              class="form-control"
              id="password"
              v-model="password"
              required
            />
          </div>
          <div v-if="errorMessage" class="size-12 text-center" style="color: red;">
            {{ errorMessage }}
          </div>
          <div class="form-group btn-group">
            <button type="submit" class="btn">Se connecter</button>
            <button
              type="button"
              class="btn btn-secondary"
              @click="goToSignup"
            >
              Créer un compte
            </button>
          </div>
          <div class="text-center size-12">
            <a class="form-link" href="#">Mot de passe oublié</a>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script>
import axios from "axios";

export default {
  name: "PageLogin",
  data() {
    return {
      email: "",
      password: "",
      errorMessage: null,
    };
  },
  methods: {
    async handleLogin() {
      this.errorMessage = null;
      try {
        const response = await axios.post(
          `${process.env.VUE_APP_API_URL}/auth/login`,
          {
            email: this.email,
            password: this.password,
          }
        );

        localStorage.setItem("token", response.data.token);

        alert("Connexion réussie !");
        this.$router.push("/dashboard"); 
      } catch (error) {
        if (error.response && error.response.data) {
          this.errorMessage = error.response.data.error;
        } else {
          this.errorMessage = "Une erreur est survenue. Veuillez réessayer.";
        }
      }
    },
    goToSignup() {
      this.$router.push("/signup");
    },
  },
};
</script>