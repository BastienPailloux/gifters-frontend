import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    proxy: {},
  },
  preview: {
    port: 3000,
  },
  // S'assurer que toutes les routes sont redirigées vers index.html pour le routage côté client
  build: {
    // Vite 8 (Rolldown) : `rollupOptions` / `manualChunks` (forme objet) remplacés par
    // `rolldownOptions` + `output.codeSplitting.groups`
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            {
              name: 'vendor',
              test: /[\\/]node_modules[\\/](react|react-dom|react-router|react-router-dom|scheduler)[\\/]/,
            },
          ],
        },
      },
    },
  },
})
