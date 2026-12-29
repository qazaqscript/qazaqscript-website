// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  app: {
    head: {
      htmlAttrs: { lang: 'kk' },
      title: 'QazaqScript — қазақша бағдарламалау тілі',
      meta: [
        { name: 'description', content: 'Қазақ тілінің нақышын заманауи бағдарламалаумен ұштастыратын жаңа тіл.' },
        { name: 'theme-color', content: '#101725' },
      ],
    },
  },
  nitro: {
    prerender: { routes: ['/'] },
  },
})
