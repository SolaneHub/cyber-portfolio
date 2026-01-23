// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({

  // Aggiunto '@nuxtjs/stylelint-module' alla lista
  modules: ['@nuxtjs/tailwindcss', '@pinia/nuxt', '@nuxt/eslint', '@nuxtjs/stylelint-module'],

  devtools: { enabled: true },
  app: {
    head: {
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&display=swap' },
      ],
    },
  },
  css: ['~/assets/css/main.css'],
  srcDir: 'app',
  compatibilityDate: '2025-07-15',

  eslint: {
    config: {
      stylistic: true,
    },
  },

  stylelint: {
    lintOnStart: false,
    fix: true,
  },
})
