import { defineConfig } from 'vite'

// Situs statis: index.html + src/. Deploy ke GitHub Pages dengan domain yudistioizza.com (public/CNAME).
export default defineConfig({
  base: '/',
  build: { target: 'es2020' },
})
