import { defineStore } from "pinia";
import axios from "axios";

export const useUserStore = defineStore("user", {
  state: () => ({
    user: null,
    token: localStorage.getItem("token") || null,
    isLoading: false,
  }),
  actions: {
    setToken(token) {
      this.token = token;
      localStorage.setItem("token", token);
      return 'ok';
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
        if (error.response.data.error == "Token expiré") {
          const refreshed = await this.refreshToken();
          if (refreshed) {
            await this.fetchUser();
          } else {
            this.user = null;
            this.token = null;
            localStorage.removeItem("token");
          }
        } else {
          console.error("Erreur lors de la récupération du profil :", error);
          this.user = null;
          this.token = null;
          localStorage.removeItem("token");
        }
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
          this.token = null;
          localStorage.removeItem("token");
          return false;
        }
    
        const response = await axios.post(
          `${process.env.VUE_APP_API_URL}/auth/refresh-token`,
          {},
          { withCredentials: true }
        );
        this.token = response.data.token;
        localStorage.setItem("token", this.token);
        return true;
      } catch (error) {
        console.error("Erreur lors du rafraîchissement du token :", error);
        this.token = null;
        localStorage.removeItem("token");
        return false;
      }
    },    

    async autoLogin() {
      this.token = localStorage.getItem("token");
      if (!this.token) {
        const refreshed = await this.refreshToken();
        if (refreshed) {
          await this.fetchUser();
        }
      } else {
        await this.fetchUser();
      }
    },

    async logout() {
      try {
        await axios.post(`${process.env.VUE_APP_API_URL}/auth/logout`, {}, { withCredentials: true });
        this.user = null;
        this.token = null;
        localStorage.removeItem("token");
      } catch (error) {
        console.error("Erreur lors de la déconnexion :", error);
      }
      window.location.reload();
    },
  },
});
