<template>
  <div class="profile-page">
    <h1>{{ $t('deleteAccountPage.title') }}</h1>
    <p>
      {{ $t('deleteAccountPage.instruction') }}
    </p>
    <input
      type="text"
      v-model="confirmationText"
      :placeholder="$t('deleteAccountPage.inputPlaceholder')"
      class="form-control password-input"
    />
    <div class="btn-group">
      <button @click="deleteAccount" :disabled="!isConfirmValid" class="btn delete-btn">
        {{ $t('deleteAccountPage.deleteButton') }}
      </button>
      <button @click="$router.push('/profile')" class="btn btn-secondary">
        {{ $t('deleteAccountPage.cancelButton') }}
      </button>
    </div>
    <div v-if="message" class="message" :class="{ error: isError }">{{ message }}</div>
  </div>
</template>
  
  <script>
  import axios from "axios";
  import { useUserStore } from "@/stores/userStore";
  
  export default {
    name: "DeleteAccountPage",
    data() {
      return {
        confirmationText: "",
        message: null,
        isError: false,
      };
    },
    computed: {
      isConfirmValid() {
        return this.confirmationText === this.$t('deleteAccountPage.confirmationValue');
      },
    },
    methods: {
      async deleteAccount() {
        try {
          await axios.delete(`${process.env.VUE_APP_API_URL}/user/delete-account`, {
            headers: {
              Authorization: `Bearer ${useUserStore().token}`,
            },
          });
          this.message = "Votre compte a été supprimé avec succès.";
          this.isError = false;
          setTimeout(() => {
            this.$router.push("/signup");
            useUserStore().logout();
          }, 2000);
        } catch (error) {
          this.message = "Une erreur est survenue lors de la suppression.";
          this.isError = true;
        }
      },
    },
  };
  </script>
  