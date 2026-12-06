import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Azure serves from the domain root, so it leaves BASE_PATH unset and gets '/'.
// GitHub Pages serves this repo (Jabulile_Dev.github.io) as a project site
// under /Jabulile_Dev.github.io/, so its workflow sets BASE_PATH to that.
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_PATH || '/',
})
