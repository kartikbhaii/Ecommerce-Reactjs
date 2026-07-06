import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  base: process.env.VERCEL ? '/' : '/Ecommerce-Reactjs',
  server: {
    proxy: {
      '/api' : {
        target: 'https://ecommerce-reactjs-ali4.onrender.com'
      },
      '/images': {
        target: 'https://ecommerce-reactjs-ali4.onrender.com'
      }
    }
  }
})
