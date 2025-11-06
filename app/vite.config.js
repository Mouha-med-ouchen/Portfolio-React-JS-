
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  base: '/Portfolio-React-JS-/',   // 👈 ضع هنا اسم المستودع على GitHub بالضبط
  plugins: [react()],
})

