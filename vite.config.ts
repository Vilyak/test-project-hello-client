import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages: сайт лежит в /test-project-hello-client/, не в корне домена
export default defineConfig({
  base: '/test-project-hello-client/',
  plugins: [react(), tailwindcss()],
})
