import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { createRequire } from 'module'

// Initialize 'require' to resolve paths like in CommonJS
const require = createRequire(import.meta.url)

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // FIX: Dynamically find the absolute path to debug's browser file
      // This prevents "ENOENT" errors by letting Node find the file for us
      debug: require.resolve('debug/src/browser.js'),
    },
  },
  optimizeDeps: {
    // Force Vite to pre-bundle 'debug' so it doesn't cause issues during dev
    include: ['debug'],
  },
})