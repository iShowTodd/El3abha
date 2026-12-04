import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [react(), tailwindcss()],
    server: {
      // In development the API runs on its own port. The proxy makes it look
      // like the same site, so the httpOnly refresh cookie works.
      proxy: {
        '/api': { target: env.VITE_API_PROXY || 'http://localhost:5000', changeOrigin: true },
      },
    },
  }
})
