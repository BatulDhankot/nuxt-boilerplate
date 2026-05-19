import { defineStore } from "pinia";

interface AppState {
  theme: "light" | "dark";
  sidebarOpen: boolean;
}

export const useAppStore = defineStore("app", {
  state: (): AppState => ({
    theme: "dark",
    sidebarOpen: false,
  }),
  actions: {
    toggleTheme() {
      this.theme = this.theme === "dark" ? "light" : "dark";
      this.applyTheme();
    },
    setTheme(theme: "light" | "dark") {
      this.theme = theme;
      this.applyTheme();
    },
    applyTheme() {
      if (process.client) {
        if (this.theme === "dark") {
          document.documentElement.classList.add("dark");
        } else {
          document.documentElement.classList.remove("dark");
        }
      }
    },
    toggleSidebar() {
      this.sidebarOpen = !this.sidebarOpen;
    },
    setSidebarOpen(state: boolean) {
      this.sidebarOpen = state;
    },
  },
  persist: true,
});
