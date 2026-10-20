import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const alvo = env.VITE_API_PROXY || 'http://127.0.0.1:3333'

  return {
    plugins: [react()],
    server: {
      port: 5173,
      proxy: {
        // Encaminha /api para o back-end que roda em outro repositório
        '/api': { target: alvo, changeOrigin: true },
      },
    },
  }
})
