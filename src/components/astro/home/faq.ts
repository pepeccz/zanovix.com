/**
 * faq.ts: preguntas frecuentes de la home.
 *
 * Fuente única: la misma lista alimenta el bloque visible (HomeFaq.astro) y el
 * JSON-LD FAQPage (index.astro). Si cambias una respuesta aquí, cambia en los
 * dos sitios a la vez. Solo hechos conocidos: nada de cifras, plazos ni
 * clientes que no se puedan señalar.
 */

export interface HomeFaqItem {
  question: string
  answer: string
}

export const HOME_FAQ: HomeFaqItem[] = [
  {
    question: '¿Qué hace Zanovix?',
    answer:
      'Somos una empresa de Málaga que ayuda a otras empresas a entender y usar la inteligencia artificial. Te explicamos qué puede hacer por tu negocio, lo construimos contigo (implantación de IA, automatizaciones, software a medida, webs y migraciones de datos entre sistemas) y nos quedamos para que siga funcionando.',
  },
  {
    question: '¿Es solo para empresas grandes?',
    answer:
      'No. Trabajamos sobre todo con pymes. Lo que importa no es el tamaño, sino tener un problema concreto que la IA o la automatización puedan resolver.',
  },
  {
    question: '¿Cómo se empieza?',
    answer:
      'Con un diagnóstico. Miramos tu negocio, te decimos qué te sirve y qué no, y sales con un plan concreto. Si antes prefieres contarnos tu caso, escríbenos desde la página de contacto.',
  },
  {
    question: '¿Es legal usar IA con los datos de mis clientes?',
    answer:
      'Depende de qué datos, de qué herramienta y de cómo se use. El RGPD y el Reglamento europeo de IA (AI Act) marcan qué se puede hacer y con qué garantías. En el diagnóstico revisamos tu caso y te explicamos las opciones. Cuando nosotros accedemos a datos personales, trabajamos con un contrato de encargo de tratamiento (art. 28 del RGPD). No es asesoramiento jurídico: si tu caso lo necesita, te lo diremos para que lo revises con tu abogado.',
  },
  {
    question: '¿Solo asesoráis o también lo construís?',
    answer:
      'Las dos cosas. La claridad es el primer paso, pero lo que recomendamos también lo construimos: implantación de IA, automatizaciones, software a medida, webs y migraciones de datos. Después podemos acompañarte con una cuota mensual para que todo siga funcionando.',
  },
  {
    question: '¿Trabajáis en persona en Málaga?',
    answer:
      'Sí. Somos un equipo pequeño de Málaga y podemos reunirnos contigo en persona.',
  },
  {
    question: '¿Cuándo son las formaciones gratuitas?',
    answer:
      'Las estamos preparando y todavía no tienen fecha. Si quieres que te avisemos cuando la tengan, déjanos tu contacto.',
  },
]
