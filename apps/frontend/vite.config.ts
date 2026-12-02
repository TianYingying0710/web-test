import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // 相对路径：部署到 GitHub Pages 的仓库子路径时，资源仍能正确加载
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    // 本地开发时把接口请求转发给后端，前端代码始终写相对路径 /api/hello
    proxy: {
      '/api': 'http://127.0.0.1:3000',
      '/health': 'http://127.0.0.1:3000'
    }
  },
  test: {
    environment: 'jsdom'
  }
});
