// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['@fontsource-variable/google-sans', '~/assets/scss/main.scss'],
  app: {
    head: {
      htmlAttrs: { lang: 'kk' },
      title: 'QazaqScript — қазақша бағдарламалау тілі',
      link: [
        {
          rel: 'preload',
          href: '/fonts/nauryz-red-keds.ttf',
          as: 'font',
          type: 'font/ttf',
          crossorigin: 'anonymous',
        },
      ],
      meta: [
        {
          name: 'description',
          content: 'Қазақ тілінің нақышын заманауи бағдарламалаумен ұштастыратын жаңа тіл.',
        },
        { name: 'theme-color', content: '#020312' },
      ],
    },
  },
  nitro: {
    prerender: { routes: ['/'] },
  },
})
