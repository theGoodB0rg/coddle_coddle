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
  // future: {
  //   compatibilityVersion: 4
  // },
  app: {
    baseURL: process.env.NUXT_APP_BASE_URL || '/',
    head: {
      title: 'Coddle – Daily Coding Challenge',
      titleTemplate: '%s · Coddle',
      htmlAttrs: {
        lang: 'en'
      },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1, viewport-fit=cover' }
      ],
      link: [{ rel: 'icon', type: 'image/png', href: '/favicon.png' }]
    }
  },
  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://thegoodb0rg.github.io/coddle_coddle'
    }
  },
  css: ['~/assets/main.css']
})
