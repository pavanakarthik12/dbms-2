import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  optimizeDeps: {
    exclude: ['sql.js']
  },
  server: {
    port: 3000,
    fs: {
      strict: false
    }
  },
  build: {
    commonjsOptions: {
      transformMixedEsModules: true
    }
  }
})
