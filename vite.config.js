import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  css: {
    // An inline (empty) PostCSS config on purpose. Without it, Vite searches
    // upward for a config file and picks up an unrelated one in a parent
    // directory. This project uses plain CSS with custom properties — there is
    // no PostCSS pipeline to configure.
    postcss: {},
  },
  server: {
    host: true,
    // port: 3000,
  },

  build: {
    // The whole site is one page of static markup; the default 4 KB inline
    // threshold would base64 the fonts into the CSS. Keep them as files so they
    // can be cached independently of the stylesheet.
    assetsInlineLimit: 0,
  },
})
