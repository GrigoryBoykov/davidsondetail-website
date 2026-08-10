import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import svgLoader from 'vite-svg-loader'

const currentDir = dirname(fileURLToPath(import.meta.url))
const scssDir = join(currentDir, 'assets', 'scss').replace(/\\/g, '/')

export default defineNuxtConfig({
  compatibilityDate: '2025-07-18',

  devtools: { enabled: false },

  css: ['~/assets/scss/main.scss'],

  runtimeConfig: {
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://www.davidsondetail.com',
    },
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#0a0a0a' },
        { name: 'format-detection', content: 'telephone=no' },
        { property: 'og:site_name', content: 'Davidson Detail' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32.png' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
    },
    pageTransition: {
      name: 'page',
      mode: 'out-in',
    },
  },

  hooks: {
    'build:manifest'(manifest) {
      for (const entry of Object.values(manifest)) {
        if (!entry.assets) continue
        entry.assets = entry.assets.filter((asset) => !/\.(avif|gif|jpe?g|png|webp)$/i.test(asset))
      }
    },
  },

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          api: 'modern',
          loadPaths: [scssDir],
          additionalData(content, filename) {
            const file = String(filename || '').replace(/\\/g, '/')
            if (file.includes('/assets/scss/')) {
              return content
            }

            return `@use "variables" as *;\n@use "mixins" as *;\n${content}`
          },
        },
      },
    },
    plugins: [svgLoader()],
  },
})
