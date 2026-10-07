/**
 * automatizacion.ts: datos de /servicios/automatizacion-e-ia (Automatizacion e IA).
 *
 * Dolor 2 de la estrategia: "Mi equipo hace a mano lo que ya no hace falta
 * hacer a mano". Recoge lo que decia la pagina de software anterior sobre
 * automatizar (IA donde ahorra trabajo, conexion con lo que ya usas, la
 * persona se queda donde aporta criterio) y lo que ya publica /diagnostico
 * sobre RGPD y AI Act. Sin cifras de horas ahorradas.
 */
import type { ServicePageData } from './types'

export const AUTOMATION_SERVICE: ServicePageData = {
  slug: 'automatizacion-e-ia',
  shortName: 'Automatización e IA',
  seo: {
    title: 'Automatización e IA para empresas en Málaga | Zanovix',
    description:
      'Automatización e inteligencia artificial para empresas de Málaga: quitamos a tu equipo el trabajo repetitivo y ponemos la IA donde de verdad ahorra tiempo.',
  },
  schema: {
    name: 'Automatización e inteligencia artificial',
    serviceType: 'Automatización de procesos e implantación de inteligencia artificial',
    description:
      'Automatizaciones entre las herramientas que ya usa la empresa e implantación de IA donde de verdad ahorra trabajo (clasificar, redactar, resumir, avisar), con la persona en el punto de decisión y teniendo en cuenta el RGPD y el Reglamento europeo de IA.',
  },
  hero: {
    title: 'Automatización e inteligencia artificial para empresas en Málaga.',
    lede: 'Quitamos a tu equipo el trabajo repetitivo y ponemos la IA donde de verdad ahorra tiempo. Tu gente se queda donde hace falta su criterio.',
  },
  situations: [
    'Tu equipo pasa horas respondiendo siempre lo mismo.',
    'Copiáis datos a mano de un programa a otro.',
    'Se pierden pedidos o confirmaciones porque nadie los persigue a tiempo.',
  ],
  build: {
    lede: 'Automatizar bien es quitar el trabajo mecánico y dejar a cada persona donde aporta, con todo ya preparado.',
    items: [
      {
        name: 'Automatizaciones entre tus herramientas',
        desc: 'Conectamos tu correo, tus hojas de cálculo y tu programa de gestión para que nadie teclee lo mismo dos veces.',
      },
      {
        name: 'IA donde ahorra trabajo',
        desc: 'Clasificar, redactar, resumir o avisar: la metemos en tu proceso donde quita trabajo, no donde queda bien en una demo.',
      },
      {
        name: 'La persona decide',
        desc: 'Lo mecánico lo hace la máquina y tu equipo revisa y decide en el punto donde de verdad importa.',
      },
      {
        name: 'Con los datos bajo control',
        desc: 'Elegimos herramientas y configuración pensando en el RGPD y en el AI Act, y te decimos qué datos no deben salir hacia una IA de terceros.',
      },
    ],
  },
  faq: [
    {
      question: '¿Cuánto cuesta automatizar un proceso?',
      answer:
        'Depende del proceso y de las herramientas que haya que conectar. Antes de empezar te damos una propuesta con el alcance y un precio cerrado, para que sepas lo que pagas antes de comprometerte.',
    },
    {
      question: '¿La IA va a sustituir a mi equipo?',
      answer:
        'No es lo que buscamos. Le quitamos el trabajo mecánico para que dedique su tiempo a lo que necesita criterio: atender, revisar y decidir.',
    },
    {
      question: '¿Qué pasa con los datos de mis clientes?',
      answer:
        'Antes de conectar nada vemos qué datos intervienen y cuáles no deben salir hacia una IA de terceros. Cuando nosotros accedemos a datos personales, trabajamos con un contrato de encargo de tratamiento (art. 28 del RGPD). Si tu caso necesita una revisión jurídica, te lo diremos para que la hagas con tu abogado.',
    },
    {
      question: '¿Tengo que cambiar los programas que ya uso?',
      answer:
        'No necesariamente. Lo normal es conectar lo que ya usas. Si una herramienta se ha quedado corta, te lo decimos y lo valoramos contigo.',
    },
  ],
  finalCta: {
    title: '¿Qué tarea os quita más tiempo?',
    lede: 'Cuéntanos qué hacéis a mano cada día. Si no tienes claro qué automatizar primero, empieza por el diagnóstico.',
  },
  contactOrigin: 'servicio-automatizacion',
}
