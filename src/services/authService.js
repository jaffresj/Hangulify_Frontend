import axios from "axios";

const API_URL = process.env.VUE_APP_API_URL;

export const authService = {
  async validateToken(token) {
    try {
      const response = await axios.get(`${API_URL}/auth/validate-token`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error) {
      return null;
    }
  },

  async refreshAccessToken(refreshToken) {
    try {
      const response = await axios.post(`${API_URL}/auth/refresh-token`, {
        refreshToken,
      });
      return response.data.token;
    } catch (error) {
      return null;
    }
  },
};
