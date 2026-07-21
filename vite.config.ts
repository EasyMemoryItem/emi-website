import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  // Served as a GitHub Pages project site at
  // https://easymemoryitem.github.io/emi-website/
  base: '/emi-website/',
  plugins: [react()],
})
