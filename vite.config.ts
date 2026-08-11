import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
    strictPort: true,
  },
  define: {
    'process.env.VITE_API_BASE': JSON.stringify('https://api.redgifs.com'),
    'process.env.VITE_APP_NAME': JSON.stringify('RedGifs Browser'),
  },
})
