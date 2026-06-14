import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// base must match the GitHub Pages project path: https://gauthiii.github.io/cognaBite/
export default defineConfig({
  base: '/cognaBite/',
  plugins: [react()],
})
