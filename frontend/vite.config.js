import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Served by PythonAnywhere at /app/ (Static files on the Web tab):
  base: '/app/',
})
