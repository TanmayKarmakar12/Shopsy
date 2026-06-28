import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: "class", // 👈 THIS MUST BE HERE FOR TAILWIND V3
  theme: {
    extend: {},
  },
  
  plugins: [
    tailwindcss(),
  ],
})