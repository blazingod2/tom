export default defineNuxtConfig({
  modules: [
    '@nuxt/ui',
    '@nuxt/image',
    '@nuxt/eslint',
    '@nuxt/icon'
  ],

  css: [
    '@/assets/css/tailwind.css'
  ],

  devServer: {
    host: '0.0.0.0',
    port: 3000
  },

  vite: {
    server: {
      allowedHosts: 'all'
    }
  },

  compatibility: {
    compatibilityDate: '2025-06-30'
  }
})