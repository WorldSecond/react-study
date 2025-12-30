import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Vite 配置文件
 * 
 * Vite 是一个现代化的前端构建工具，具有以下特点：
 * - 快速的开发服务器启动（基于 ES modules）
 * - 热模块替换（HMR）
 * - 优化的生产构建
 * 
 * @see https://vitejs.dev/config/
 */
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    open: true
  }
})

