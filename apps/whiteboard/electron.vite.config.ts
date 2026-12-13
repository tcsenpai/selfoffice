import react from '@vitejs/plugin-react'
import { defineConfig, externalizeDepsPlugin } from 'electron-vite'

export default defineConfig({
  main: {
    plugins: [
      externalizeDepsPlugin({
        exclude: [
          '@selfoffice/electron-utils',
          '@selfoffice/ai-provider',
          '@selfoffice/ai-search',
          '@selfoffice/i18n',
          '@selfoffice/ui',
          '@selfoffice/vsdx-reader',
          'zod',
        ],
      }),
    ],
  },
  preload: {},
  renderer: { plugins: [react()] },
})
