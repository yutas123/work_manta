import { fileURLToPath, URL } from 'node:url'
import svgLoader from 'vite-svg-Loader'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools(), svgLoader()],
  server: {
    host: true, // ネットワーク上のどのIPアドレスからでもアクセス可能
    port: 5177, // デフォルトのポート番号
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        api: 'modern-compiler',
        additionalData: `
          @use '@/assets/styles/main.scss' as *;
        `,
      },
    },
  },
})
