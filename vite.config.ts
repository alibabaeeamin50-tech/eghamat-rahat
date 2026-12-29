import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Deployed to GitHub Pages under https://<user>.github.io/eghamat-rahat/
export default defineConfig({
  plugins: [react()],
  base: '/eghamat-rahat/',
})
