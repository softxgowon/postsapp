import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // относительные пути. сайт работает при любом названии репозитория
  base: './',
  plugins: [react()],
})
