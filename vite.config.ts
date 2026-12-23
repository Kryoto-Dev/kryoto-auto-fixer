import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwind from '@tailwindcss/vite'
import { fileURLToPath, URL } from 'node:url'
import desktop from '../kryoto-desktop/package.json' with { type: 'json' }
export default defineConfig({
  plugins: [react(), tailwind()],
  // Desktop's shared files read it, and there it means Desktop's own version.
  define: { __APP_VERSION__: JSON.stringify(desktop.version) },
  resolve: { alias: { '@': fileURLToPath(new URL('../kryoto-desktop/src', import.meta.url)) }, dedupe: ['react', 'react-dom'] },
  server: { port: 1422, strictPort: true, fs: { allow: ['..'] } },
  clearScreen: false,
})
