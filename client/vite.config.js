import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import wasm from 'vite-plugin-wasm'
import topLevelAwait from 'vite-plugin-top-level-await'
import path from 'node:path' // Import path module

export default defineConfig({
  plugins: [
    react(),
    wasm(),
    topLevelAwait()
  ],
  resolve: {
    alias: {
      // ① force the bundler to keep the whole pkg
      '@dimforge/rapier3d': path.resolve(
        './node_modules/@dimforge/rapier3d'
      ),
    },
  },
  optimizeDeps: {
    exclude: ['@dimforge/rapier3d'],   // ② no pre-bundle
  },
  server: {
    headers: {
      // ③ allow WASM to be fetched in dev
      'Cross-Origin-Opener-Policy': 'same-origin',
      'Cross-Origin-Embedder-Policy': 'require-corp',
    },
  },
  build: {
    target: 'esnext',
  },
})