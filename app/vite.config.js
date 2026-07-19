import { defineConfig } from 'vite'

export default defineConfig({
  // the ritual markdown lives one level up from the app root
  server: { fs: { allow: ['..'] } },
})
