export default defineNuxtConfig({
  app: {
    baseURL: '/Akbulak/',   // имя репозитория, со слэшем
  },
  nitro: {
    preset: 'github-pages',
  },
  css: ['@/assets/css/main.css'],
  devtools: { enabled: true }
})
