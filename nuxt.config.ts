// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  icon: {
    clientBundle: {
      icons: [
        'tabler:brand-github',
        'tabler:heart',
        'tabler:download',
        'tabler:book',
        'tabler:arrow-up-right',
        'tabler:check',
        'tabler:chevron-down',
      ],
    },
  },
  modules: ['@nuxt/ui'],
  ui: { fonts: false, colorMode: false },
  css: ['~/assets/ui.css', '@fontsource-variable/figtree', '~/assets/scss/main.scss'],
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
          content: 'Қазақ тілінің нақышын заманауи бағдарламалаумен ұштастыратын жаңа тіл',
        },
        { name: 'theme-color', content: '#020312' },
      ],
    },
  },
  nitro: {
    prerender: { routes: ['/'] },
  },
})
