import path from 'node:path'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '~': path.resolve(__dirname, './src'),
      '~/common': path.resolve(__dirname, './src/common'),
      '~/configs': path.resolve(__dirname, './src/configs'),
      '~/constants': path.resolve(__dirname, './src/constants'),
      '~/libs': path.resolve(__dirname, './src/libs'),
      '~/modules': path.resolve(__dirname, './src/modules'),
    },
  },
})
