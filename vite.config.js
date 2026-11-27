import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

// base './' lets the site work from any folder on your hosting
export default defineConfig({
  base: './',
  plugins: [vue(), tailwindcss()],
})
