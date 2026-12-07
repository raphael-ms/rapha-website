import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  build: {
    target: 'es2020',
    minify: 'oxc',
    cssMinify: 'lightningcss',
    // The SSR bundle (used only for prerendering) doesn't need client chunking.
    rollupOptions: isSsrBuild
      ? undefined
      : {
          output: {
            manualChunks(id) {
              if (id.includes('framer-motion')) {
                return 'framer-motion';
              }
            },
          },
        },
  },
}))
