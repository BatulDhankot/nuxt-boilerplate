import { defineStore } from "pinia";

interface User {
  id: number;
  name: string;
  email: string;
  avatar?: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  loading: boolean;
}

export const useAuthStore = defineStore("auth", {
  state: (): AuthState => ({
    user: null,
    token: null,
    refreshToken: null,
    loading: false,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    async login(credentials: any) {
      this.loading = true;
      try {
        const { $api } = useNuxtApp();
        const response = await $api.post("/auth/login", credentials);

        // Assuming API returns token (accessToken) and refreshToken
        this.token = response.data.token || response.data.accessToken;
        this.refreshToken = response.data.refreshToken;
        this.user = response.data.user;

        return response.data;
      } finally {
        this.loading = false;
      }
    },

    async register(formData: any) {
      this.loading = true;
      try {
        const { $api } = useNuxtApp();
        const response = await $api.post("/auth/register", formData);

        this.token = response.data.token || response.data.accessToken;
        this.refreshToken = response.data.refreshToken;
        this.user = response.data.user;

        return response.data;
      } finally {
        this.loading = false;
      }
    },

    async refresh() {
      if (!this.refreshToken) {
        throw new Error("No refresh token available");
      }

      try {
        const { $api } = useNuxtApp();
        // Use a clean axios instance or a specific endpoint that doesn't trigger the interceptor recursively if needed
        // but usually, the interceptor handles it.
        const response = await $api.post("/auth/refresh", {
          refreshToken: this.refreshToken,
        });

        this.token = response.data.token || response.data.accessToken;
        this.refreshToken = response.data.refreshToken || this.refreshToken; // Update if new one provided

        return response.data;
      } catch (error) {
        this.logout();
        throw error;
      }
    },

    async forgotPassword(email: string) {
      this.loading = true;
      try {
        const { $api } = useNuxtApp();
        const response = await $api.post("/auth/forgot-password", { email });
        return response.data;
      } finally {
        this.loading = false;
      }
    },

    async resetPassword(data: any) {
      this.loading = true;
      try {
        const { $api } = useNuxtApp();
        const response = await $api.post("/auth/reset-password", data);
        return response.data;
      } finally {
        this.loading = false;
      }
    },

    async verifyEmail(token: string) {
      this.loading = true;
      try {
        const { $api } = useNuxtApp();
        const response = await $api.post("/auth/verify-email", { token });
        return response.data;
      } finally {
        this.loading = false;
      }
    },

    logout() {
      this.user = null;
      this.token = null;
      this.refreshToken = null;
      navigateTo("/login");
    },

    setUser(user: User) {
      this.user = user;
    },

    setToken(token: string) {
      this.token = token;
    },

    setRefreshToken(token: string) {
      this.refreshToken = token;
    },
  },

  persist: true,
});
