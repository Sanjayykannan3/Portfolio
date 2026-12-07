import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base './' keeps asset paths working on GitHub Pages sub-folders
export default defineConfig({ base: './', plugins: [react(), tailwindcss()] })
