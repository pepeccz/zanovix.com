/**
 * web.ts: datos de /servicios/diseno-desarrollo-web (Web y visibilidad).
 *
 * Dolor 1 de la estrategia: "No me encuentran donde ahora se busca". Recoge
 * lo que decian la pagina web anterior y la retirada /servicios/visibilidad-en-ia
 * (que ahora redirige aqui): web a medida, rapida y accesible, preparada para
 * buscadores y asistentes de IA, y medir como te ven las IAs. Sin prometer
 * posiciones en ChatGPT, que no existen.
 */
import type { ServicePageData } from './types'

export const WEB_SERVICE: ServicePageData = {
  slug: 'diseno-desarrollo-web',
  shortName: 'Web y visibilidad',
  seo: {
    title: 'Diseño y desarrollo web en Málaga | Zanovix',
    description:
      'Diseño y desarrollo web a medida en Málaga: webs rápidas y claras, preparadas para que te entiendan Google y los asistentes de IA. Sin plantillas.',
  },
  schema: {
    name: 'Diseño y desarrollo web',
    serviceType: 'Diseño y desarrollo web a medida',
    description:
      'Webs a medida, rápidas, claras y accesibles, con la estructura, los datos estructurados y el SEO técnico necesarios para que las entiendan los buscadores y los asistentes de IA. Incluye medir cómo presentan al negocio los asistentes de IA.',
  },
  hero: {
    title: 'Diseño y desarrollo web en Málaga.',
    lede: 'Una web rápida y clara, hecha a medida de tu negocio, que entiendan tus clientes, los buscadores y los asistentes de IA que cada vez responden por ellos.',
  },
  situations: [
    'Tus clientes preguntan a ChatGPT o a Google por lo que haces y tu empresa no sale.',
    'Tu web es lenta, confusa o ya no se parece a lo que haces hoy.',
    'Está hecha con una plantilla y eres tú quien se ha tenido que adaptar a ella.',
  ],
  build: {
    lede: 'Una web es el cimiento de cómo te encuentran. La hacemos para las personas y para las máquinas que hoy responden por ellas.',
    items: [
      {
        name: 'Una web a medida',
        desc: 'Diseñada y construida para tu negocio, sin plantillas a las que te toque adaptarte tú.',
      },
      {
        name: 'Clara desde el primer vistazo',
        desc: 'Que tu cliente entienda qué haces y cómo contactarte sin tener que buscarlo.',
      },
      {
        name: 'Rápida y accesible',
        desc: 'Carga rápido, funciona en cualquier dispositivo y la puede usar todo el mundo.',
      },
      {
        name: 'Que te entiendan los buscadores y la IA',
        desc: 'Estructura, datos estructurados y SEO técnico para que Google y los asistentes de IA sepan quién eres, qué haces y dónde.',
      },
      {
        name: 'Saber cómo te ven las IAs',
        desc: 'Preguntamos a los asistentes de IA por tu sector, como lo haría un cliente, y vemos si apareces, quién aparece en tu lugar y por qué.',
      },
    ],
    note: 'Nadie puede garantizarte aparecer en ChatGPT: los asistentes de IA no tienen posiciones fijas. Lo que sí hacemos es dejar la base lista y trabajar las señales que de verdad influyen.',
  },
  faq: [
    {
      question: '¿Cuánto cuesta una web?',
      answer:
        'Depende de lo que necesite tu negocio. Antes de empezar te damos una propuesta con el alcance y un precio cerrado, para que sepas lo que pagas antes de comprometerte.',
    },
    {
      question: '¿Me garantizáis aparecer en ChatGPT o en Google?',
      answer:
        'No, y desconfía de quien te lo garantice. Los asistentes de IA no tienen posiciones fijas y sus respuestas cambian. Lo que hacemos es dejar tu web preparada para que te entiendan, medir cómo te presentan hoy y trabajar las señales que influyen.',
    },
    {
      question: '¿Usáis plantillas?',
      answer:
        'No. Diseñamos y construimos la web para tu negocio. Así se adapta a cómo trabajas tú y no al revés.',
    },
    {
      question: '¿Tengo que empezar por el diagnóstico?',
      answer:
        'No es obligatorio. Si ya sabes que lo que necesitas es una web, cuéntanos tu caso y te hacemos una propuesta. Si no lo tienes claro, el diagnóstico te ayuda a decidir qué hacer primero.',
    },
  ],
  finalCta: {
    title: '¿Hablamos de tu web?',
    lede: 'Cuéntanos qué tienes hoy y qué te gustaría conseguir. Si no tienes claro por dónde empezar, empieza por el diagnóstico.',
  },
  contactOrigin: 'servicio-web',
}
