import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  
  build: {
    // Build to local dist first for testing
    outDir: path.resolve(__dirname, './dist'),
    emptyOutDir: true,
    
    rollupOptions: {
      output: {
        entryFileNames: 'js/app.js',
        chunkFileNames: 'js/[name].js',
        assetFileNames: ({ name }) => {
          if (name?.endsWith('.css')) {
            return 'css/style.css'
          }
          return 'assets/[name][extname]'
        },
        format: 'iife',
        name: 'PagePerfectApp',  // Creates window.PagePerfectApp
      }
    }
  }
})