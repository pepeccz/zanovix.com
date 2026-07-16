// @ts-check
import { defineConfig } from 'astro/config'
import node from '@astrojs/node'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import mdx from '@astrojs/mdx'
import tailwindcss from '@tailwindcss/vite'

// https://astro.build/config
// Note: In Astro 6, 'hybrid' was renamed to 'static' (same behavior).
// Bajo output: 'server', SSR es el modo POR DEFECTO para cada ruta; las
// paginas optan a static explicitamente con `export const prerender = true`
// (unico caso en el repo: src/pages/casos/[...slug].astro).
export default defineConfig({
  // URL canonica del sitio: la usan el sitemap y las URLs absolutas.
  site: 'https://zanovix.com',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  // sitemap: genera sitemap-index.xml para las rutas indexables del sitio
  // (la mayoria SSR bajo output: 'server', no "prerenderizadas"). Excluye las
  // paginas de desarrollo (/dev/*) y las paginas de resultado de checkout de
  // /tienda (gracias/cancelado): son paginas por-transaccion sin contenido
  // canonico ni valor SEO propio, no deben indexarse ni listarse.
  integrations: [
    react(),
    mdx(),
    sitemap({
      filter: (page) =>
        !page.includes('/dev/') &&
        !page.includes('/tienda/gracias') &&
        !page.includes('/tienda/cancelado'),
    }),
  ],
  // La antigua "Auditoría AI Readiness" se promueve a /diagnostico (la puerta
  // del embudo). 301 permanente para preservar SEO y enlaces existentes.
  redirects: {
    '/servicios/auditoria-ai-readiness': {
      status: 301,
      destination: '/diagnostico',
    },
    // GEO se separa: el servicio web pasa a ser construccion pura, y los
    // activos GEO (simulador, mecanismo) viven en /servicios/visibilidad-en-ia.
    // La web mantiene su slug propio sin "-geo". 301 para preservar SEO.
    '/servicios/diseno-desarrollo-web-geo': {
      status: 301,
      destination: '/servicios/diseno-desarrollo-web',
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  server: { host: true, port: 4321 },
  build: {
    inlineStylesheets: 'auto',
  },
  scopedStyleStrategy: 'attribute',
  prefetch: { prefetchAll: false, defaultStrategy: 'hover' },
})
