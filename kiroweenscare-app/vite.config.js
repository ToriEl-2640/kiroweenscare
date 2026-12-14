/* global process */
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
// VITE_BASE lets the GitHub Pages build serve from a sub-path (e.g. /kiroweenscare/).
// It defaults to '/', which is what Vercel and local dev use.
export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
})
