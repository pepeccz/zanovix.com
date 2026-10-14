// @ts-check
import { defineConfig, passthroughImageService } from 'astro/config'
import node from '@astrojs/node'
import react from '@astrojs/react'
import sitemap from '@astrojs/sitemap'
import tailwindcss from '@tailwindcss/vite'

// https://astro.build/config
// Note: In Astro 6, 'hybrid' was renamed to 'static' (same behavior).
// SSR pages opt-in via `export const prerender = false`.
export default defineConfig({
  // URL canonica del sitio: la usan el sitemap y las URLs absolutas.
  site: 'https://zanovix.com',
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  // Sin procesado de imagenes de Astro: la web no usa astro:assets (las
  // imagenes se optimizan a mano a AVIF/WebP en public/). Asi el build no
  // necesita sharp, que es una dependencia nativa.
  image: { service: passthroughImageService() },
  // sitemap: genera sitemap-index.xml para las rutas prerenderizadas.
  integrations: [react(), sitemap()],
  // La antigua "Auditoría AI Readiness" se promueve a /diagnostico (la puerta
  // del embudo). 301 permanente para preservar SEO y enlaces existentes.
  redirects: {
    '/servicios/auditoria-ai-readiness': {
      status: 301,
      destination: '/diagnostico',
    },
    // La web mantiene su slug propio sin "-geo". 301 para preservar SEO.
    '/servicios/diseno-desarrollo-web-geo': {
      status: 301,
      destination: '/servicios/diseno-desarrollo-web',
    },
    // Visibilidad en IA se funde en Web y visibilidad, y la consultoria TIC
    // pasa a ser el diagnostico (paso Entender). Destinos directos a paginas
    // 200, sin cadenas de redirecciones.
    '/servicios/visibilidad-en-ia': {
      status: 301,
      destination: '/servicios/diseno-desarrollo-web',
    },
    '/servicios/consultoria-tic': {
      status: 301,
      destination: '/diagnostico',
    },
    // /metodologia se funde en /sobre ("Como trabajamos un proyecto") y el
    // manifiesto se retira; sus valores viven ahora en /sobre. 301 para
    // preservar SEO y enlaces existentes.
    '/metodologia': {
      status: 301,
      destination: '/sobre',
    },
    '/manifiesto': {
      status: 301,
      destination: '/sobre',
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
