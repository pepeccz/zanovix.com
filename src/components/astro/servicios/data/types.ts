/**
 * types.ts: forma de los datos de una pagina de servicio (paso 3, Construir).
 *
 * Cada pagina de servicio es un fichero de datos (web.ts, automatizacion.ts,
 * software.ts) que pinta la misma plantilla (ServicePage.astro). Asi las tres
 * paginas comparten estructura, estilo y SEO, y solo cambia el contenido.
 *
 * Reglas de contenido: solo lo que ya decian las paginas anteriores y la
 * estrategia (docs/estrategia/01-estrategia-mensaje.md). Sin cifras, plazos,
 * precios, tecnologias ni garantias inventadas.
 */
import type { HomeFaqItem } from '../../home/faq'

export interface ServiceBuildItem {
  /** Titular corto del bloque "Que construimos". */
  name: string
  /** Una linea que lo explica. */
  desc: string
}

export interface ServicePageData {
  /** Slug bajo /servicios/ (sin barras). */
  slug: string
  /** Nombre corto del servicio, para migas de pan y el hub. */
  shortName: string
  seo: {
    /** <title>, 60 caracteres como mucho, con intencion local. */
    title: string
    /** Meta description, entre 140 y 160 caracteres, con Malaga. */
    description: string
  }
  /** Datos para el JSON-LD Service (sin offers ni precio). */
  schema: {
    name: string
    serviceType: string
    description: string
  }
  hero: {
    /** Unico H1 de la pagina. */
    title: string
    lede: string
  }
  /** "¿Te suena?": tres situaciones como mucho, una linea cada una. */
  situations: string[]
  /** "Que construimos": de tres a cinco piezas. */
  build: {
    lede: string
    items: ServiceBuildItem[]
    /** Nota honesta opcional bajo la lista (limites, lo que no prometemos). */
    note?: string
  }
  /** Preguntas frecuentes: fuente unica del bloque visible y del FAQPage. */
  faq: HomeFaqItem[]
  /** Cierre de la pagina. */
  finalCta: {
    title: string
    lede: string
  }
  /** Origen para el asistente de contacto ([data-contact-origin]). */
  contactOrigin: string
}
