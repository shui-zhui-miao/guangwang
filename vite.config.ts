/// <reference types="vitest" />

import path from 'node:path'
import type { Connect } from 'vite'
import { defineConfig } from 'vite'
import Vue from '@vitejs/plugin-vue'
import Pages from 'vite-plugin-pages'
import Components from 'unplugin-vue-components/vite'
import AutoImport from 'unplugin-auto-import/vite'
import UnoCSS from 'unocss/vite'
import VueMacros from 'unplugin-vue-macros/vite'

const pageEntries = new Map([
  ['/', '/index.html'],
  ['/privacy', '/privacy/index.html'],
  ['/terms', '/terms/index.html'],
  ['/users', '/terms/index.html'],
  ['/eula', '/eula/index.html'],
  ['/child-safety', '/policies.html'],
])
const servePageEntry: Connect.NextHandleFunction = (request, _response, next) => {
  const pathname = request.url?.split('?', 1)[0].replace(/\/$/, '') || '/'
  const entry = pageEntries.get(pathname)
  if (entry)
    request.url = entry
  next()
}

export default defineConfig({
  build: {
    rollupOptions: {
      input: path.resolve(__dirname, 'policies.html'),
    },
  },
  resolve: {
    alias: {
      '~/': `${path.resolve(__dirname, 'src')}/`,
    },
  },
  plugins: [
    {
      name: 'page-entries',
      configureServer(server) {
        server.middlewares.use(servePageEntry)
      },
      configurePreviewServer(server) {
        server.middlewares.use(servePageEntry)
      },
    },
    VueMacros({
      defineOptions: false,
      defineModels: false,
      plugins: {
        vue: Vue({
          script: {
            propsDestructure: true,
            defineModel: true,
          },
        }),
      },
    }),

    // https://github.com/hannoeru/vite-plugin-pages
    Pages(),

    // https://github.com/antfu/unplugin-auto-import
    AutoImport({
      imports: [
        'vue',
        'vue-router',
        '@vueuse/core',
      ],
      dts: true,
      dirs: [
        './src/composables',
      ],
      vueTemplate: true,
    }),

    // https://github.com/antfu/vite-plugin-components
    Components({
      dts: true,
    }),

    // https://github.com/antfu/unocss
    // see uno.config.ts for config
    UnoCSS(),
  ],

  // https://github.com/vitest-dev/vitest
  test: {
    environment: 'jsdom',
  },
})
