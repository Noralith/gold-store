import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/gold-store/' : '/',
  build: {
    // Keep min/max-width queries readable by iOS 15 Safari on iPhone 7.
    cssTarget: ['ios15.4', 'chrome107', 'edge107', 'firefox104'],
  },
  plugins: [
    react(),
    tailwindcss(),
  ],
}))
