<template>
    <div class="center-all">
      <div class="block-form1">
        <form @submit.prevent="handleResetPassword">
          <h1 class="text-form text-center">Réinitialiser le mot de passe</h1>
  
          <div v-if="tokenNotValid" class="form-group-c">
            <label for="newPassword">Nouveau mot de passe</label>
            <input
              type="password"
              id="newPassword"
              class="form-control"
              v-model="newPassword"
              placeholder="Entrez votre nouveau mot de passe"
              required
            />
          </div>
  
          <div v-if="message" class="size-12 text-center" :style="{ color: messageColor }">
            {{ message }}
          </div>
  
          <div v-if="tokenNotValid" class="form-group btn-group">
            <button type="submit" class="btn">Réinitialiser</button>
          </div>
        </form>
      </div>
    </div>
  </template>
  
  <script>
  import axios from "axios";
  import { ref, onMounted } from "vue";
  
  export default {
    name: "ResetPassword",
    setup() {
      const newPassword = ref("");
      const message = ref(null);
      const tokenNotValid = ref(null);
      const messageColor = ref("red");
      const token = ref(null);
  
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
  
        message.value = null;
        try {
          const response = await axios.post(`${process.env.VUE_APP_API_URL}/auth/reset-password`, {
            token: token.value,
            newPassword: newPassword.value,
          });
          message.value = response.data.message;
          messageColor.value = "green";
        } catch (error) {
          if (error.response && error.response.data) {
            message.value = error.response.data.error;
          } else {
            message.value = "Une erreur est survenue. Veuillez réessayer.";
          }
          messageColor.value = "red";
        }
      };
  
      return {
        newPassword,
        message,
        messageColor,
        handleResetPassword,
      };
    },
  };
  </script>