// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  css: ["~/assets/css/main.css"],

  modules: [
    "@nuxt/eslint",
    "@pinia/nuxt",
    "@pinia-plugin-persistedstate/nuxt",
    "@nuxtjs/tailwindcss",
    "@nuxtjs/sitemap",
  ],

  site: {
    url: process.env.NUXT_SITE_URL || "https://example.com",
    name: "Nuxt Template",
  },

  sitemap: {
    exclude: ["/", "/reset-password"],

    urls: [
      {
        loc: "/login",
        changefreq: "monthly" as const,
        priority: 0.8,
        lastmod: new Date().toISOString(),
      },
      {
        loc: "/register",
        changefreq: "monthly" as const,
        priority: 0.8,
        lastmod: new Date().toISOString(),
      },
      {
        loc: "/forgot-password",
        changefreq: "yearly" as const,
        priority: 0.5,
        lastmod: new Date().toISOString(),
      },
    ],

    sitemaps: false,

    cacheMaxAgeSeconds: 3600,

    defaults: {
      changefreq: "monthly" as const,
      priority: 0.5,
    },
  },

  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.API_BASE_URL || "https://api.example.com",
    },
  },

  pinia: {
    storesDirs: ["./app/stores/**"],
  },
});
