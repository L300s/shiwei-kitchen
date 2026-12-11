import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base 设为 './'，打包后的 dist 可以直接双击 index.html 打开，方便课程答辩演示
export default defineConfig({
  base: './',
  plugins: [vue()],
  server: {
    port: 5173,
    open: true
  }
})
