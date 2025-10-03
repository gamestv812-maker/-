import { defineConfig } from 'vite';
import { createSvgIconsPlugin } from 'vite-plugin-svg-icons';
import { resolve } from 'path';

export default defineConfig({
  // Настройки сервера разработки
  server: {
    port: 3000,
    open: true,
    host: true
  },
  
  // CSS настройки
  css: {
    preprocessorOptions: {
      scss: {
        // additionalData: `@import "./scss/_variables.scss"; @import "./scss/_mixins.scss";`
      }
    }
  },
  
  // Плагины
  plugins: [
    // Плагин для автоматического создания SVG спрайтов
    createSvgIconsPlugin({
      iconDirs: [resolve(process.cwd(), 'assets/icons')],
      symbolId: 'icon-[name]',
      inject: 'body-last',
      customDomId: '__svg__icons__dom__'
    })
  ],

  // Настройки билда для multi-page app
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        audit: resolve(__dirname, 'FederalBudgetAudit.html')
      }
    }
  }
});