import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: './',
  plugins: [
    react(),
    {
      name: 'production-html',
      apply: 'build',
      transformIndexHtml: {
        order: 'pre',
        handler(html) {
          // Vite rebases asset URLs but leaves ordinary download and journal links as written.
          const relativeLinks = html.replaceAll('href="/math/', 'href="./math/')
          const policy =
            "default-src 'self'; base-uri 'none'; connect-src 'none'; object-src 'none'; form-action 'none'; script-src 'self'; style-src 'self'; font-src 'self'; img-src 'self' data:"
          return relativeLinks.replace(
            '<head>',
            `<head>\n    <meta http-equiv="Content-Security-Policy" content="${policy}">`,
          )
        },
      },
    },
  ],
  build: {
    assetsInlineLimit: 0,
    rolldownOptions: {
      output: {
        codeSplitting: {
          groups: [
            { name: 'three-core', test: /three\.core\.js$/ },
            { name: 'three-renderer', test: /three\.module\.js$/ },
          ],
        },
      },
    },
  },
})
