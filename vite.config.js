import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// BASE_PATH is the sub-folder the site is served from.
//   local / own domain : leave empty  -> '/'
//   GitHub Pages       : set by .github/workflows/deploy.yml to '/YOUR-REPO-NAME/'
export default defineConfig({
  // base: process.env.BASE_PATH || '/',
  base:'/tmh-school-website/',
  plugins: [react(), tailwindcss()],
})
