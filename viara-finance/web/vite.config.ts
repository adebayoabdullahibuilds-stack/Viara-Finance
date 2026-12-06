import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  preview: {
    host: '0.0.0.0',
    port: Number(process.env.PORT ?? 4173),
    strictPort: true,
    allowedHosts: ['viara-finance-finance.pxxl.pro'],
  },
})
