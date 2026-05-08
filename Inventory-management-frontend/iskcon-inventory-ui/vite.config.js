import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// export default defineConfig({
//   plugins: [react(), tailwindcss()],
// })

export default defineConfig({
  content: ["./index.html","./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {

      colors:{
        primary:"#FF7A18",
        secondary:"#FFB347",
        purple:"#8E2DE2",
        deep:"#4A00E0"
      },

      fontFamily:{
        poppins:["Poppins","sans-serif"],
        spiritual: ["Cinzel", "serif"],
        dashboard: ["Orbitron", "sans-serif"],
        clean: ["Inter", "sans-serif"]
      }

    },
  },
 plugins: [react(), tailwindcss()],
})