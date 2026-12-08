import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
export default defineConfig({
  base: './',
  server: { watch: { ignored: ['**/portfolio/**', '**/screenshots/**', '**/backup/**', '**/.npm-cache/**'] } },
  plugins: [vue(), {
    name: 'portfolio-open-graph',
    transformIndexHtml(html) {
      const raw = process.env.SITE_URL?.trim()
      if (!raw) return html.replace('__OG_IMAGE_URL__', './og-cover.png').replace('<!-- OG_URL -->', '')
      const url = new URL(raw)
      if (url.protocol !== 'https:' || url.search || url.hash || url.username || url.password) throw new Error('SITE_URL должен быть HTTPS-адресом страницы без параметров и фрагмента')
      const site = url.href.endsWith('/') ? url.href : `${url.href}/`
      const escape = (value: string) => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
      return html.replace('__OG_IMAGE_URL__', escape(new URL('og-cover.png', site).href)).replace('<!-- OG_URL -->', `<meta property="og:url" content="${escape(site)}">`)
    },
  }],
})
