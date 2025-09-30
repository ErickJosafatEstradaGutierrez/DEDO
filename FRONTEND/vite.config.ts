import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // permite acceder desde la red local
    port: 5173  // opcional, tu puerto actual
  }
});