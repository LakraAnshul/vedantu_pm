import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vercel auto-detects Vite. No base path needed for root deploys.
export default defineConfig({
  plugins: [react()],
})
