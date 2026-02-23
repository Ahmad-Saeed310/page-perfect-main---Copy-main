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
    outDir: path.resolve(__dirname, '../your-wordpress-site/wp-content/plugins/page-perfect-app/assets'),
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
        // ADD THIS LINE - Output as IIFE not ES module
        format: 'iife',
        name: 'PagePerfectApp'
      }
    }
  }
})