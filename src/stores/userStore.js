import { defineStore } from "pinia";
import axios from "axios";

export const useUserStore = defineStore("user", {
  state: () => ({
    user: null,
    token: localStorage.getItem("token") || null,
    isLoading: false,
  }),
  actions: {
    loading() {
      this.isLoading = !this.isLoading;
    },

    setToken(token) {
      this.token = token;
      localStorage.setItem("token", token);
      return "ok";
    },

    clearAuth() {
      this.user = null;
      this.token = null;
      localStorage.removeItem("token");
    },

    async fetchUser() {
      if (!this.token) return;
      
      this.isLoading = true;
      try {
        const response = await axios.get(`${process.env.VUE_APP_API_URL}/user/profile`, {
          headers: {
            Authorization: `Bearer ${this.token}`,
          },
        });
        this.user = response.data;
      } catch (error) {
        if (error.response && error.response.data.error === "Token expiré") {
          const refreshed = await this.refreshToken();
          if (refreshed) {
            return await this.fetchUser(); // Relance la requête après refresh
          }
        }
        console.error("Erreur lors de la récupération du profil :", error);
        this.clearAuth();
      } finally {
        this.isLoading = false;
      }
    },

    async refreshToken() {
      try {
        const hasTokenResponse = await axios.get(
          `${process.env.VUE_APP_API_URL}/auth/has-refresh-token`,
          { withCredentials: true }
        );

        if (!hasTokenResponse.data.hasRefreshToken) {
          this.clearAuth();
          return false;
        }

        const response = await axios.post(
          `${process.env.VUE_APP_API_URL}/auth/refresh-token`,
          {},
          { withCredentials: true }
        );

        this.setToken(response.data.token);
        return true;
      } catch (error) {
        console.error("Erreur lors du rafraîchissement du token :", error);
        this.clearAuth();
        return false;
      }
    },

    async autoLogin() {
      if (!this.token) {
        if (await this.refreshToken()) {
          await this.fetchUser();
        }
      } else {
        await this.fetchUser();
      }
    },

    async logout() {
      try {
        await axios.post(`${process.env.VUE_APP_API_URL}/auth/logout`, {}, { withCredentials: true });
      } catch (error) {
        console.error("Erreur lors de la déconnexion :", error);
      } finally {
        this.clearAuth();
      }
    },
  },
});
