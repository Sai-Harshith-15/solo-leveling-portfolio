import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom'],
          'vendor-three': ['three'],
          'vendor-animation': ['gsap', 'gsap/ScrollTrigger', 'motion'],
          'vendor-icons': ['@phosphor-icons/react'],
        },
      },
    },
  },
})
