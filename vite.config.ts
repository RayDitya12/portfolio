import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  // Relative base: Pages currently serves the site under /portfolio/ and
  // will serve it from the domain root once the custom domain resolves.
  base: './',
  plugins: [react(), tailwindcss()],
})
