import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

// Two static entry points (A1):
//  - index.html → main React site (react-router)
//  - lp.html    → standalone ad landing page (NO router, NO framer-motion — tiny bundle)
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: fileURLToPath(new URL('./index.html', import.meta.url)),
        lp: fileURLToPath(new URL('./lp.html', import.meta.url)),
      },
    },
  },
})
