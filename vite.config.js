import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  server: {
    host: true,                 // allow external access
    allowedHosts: [
      '2500-2401-4900-93b4-cf79-996f-6f62-ffb5-bccf.ngrok-free.app'
    ]
  }
})
