import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Vite dev server → Spring(8080) 프록시
export default defineConfig({
    plugins: [react()],
    server: {
        proxy: {
            '/api': 'http://localhost:8080'
        }
    }
})
