import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  srcDir: 'src',
  modules: [
    [
      '@nuxtjs/tailwindcss',
      {
        viewer: false
      }
    ]
  ],
  typescript: {
    strict: true,
    shim: false
  },
  future: {
    compatibilityVersion: 4
  },
  app: {
    head: {
      title: 'Coddle — Daily Coding Word Game',
      titleTemplate: '%s · Coddle — Daily Coding Word Game',
      htmlAttrs: {
        lang: 'en'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' },
        {
          name: 'description',
          content: 'Guess the 5-letter programming term in 6 tries. New puzzle every UTC day.'
        },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'Coddle' }
      ],
      link: [{ rel: 'icon', type: 'image/png', href: '/favicon.png' }]
    }
  },
  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://coddle.dev'
    }
  },
  css: ['~/assets/main.css']
})
