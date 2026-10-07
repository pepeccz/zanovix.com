/**
 * faq.ts: preguntas frecuentes de /diagnostico.
 *
 * Fuente unica: la misma lista alimenta el bloque visible (HomeFaq.astro,
 * reutilizado) y el JSON-LD FAQPage (diagnostico/index.astro). Solo hechos de
 * la ficha del servicio (diagnostico-ia/servicio.md). Sin precio: el importe
 * se cierra antes de empezar y no se publica (decision del 2026-10-07).
 */
import type { HomeFaqItem } from '../home/faq'

export const DIAGNOSTICO_FAQ: HomeFaqItem[] = [
  {
    question: '¿Cuánto cuesta el diagnóstico?',
    answer:
      'Tiene un precio cerrado que acordamos contigo antes de empezar, según el tamaño de tu negocio y la profundidad que necesites: no es lo mismo mirar un área de una empresa pequeña que varias áreas o sedes. Es un pago único y sabes lo que pagas antes de que empecemos.',
  },
  {
    question: '¿Cuánto tarda?',
    answer:
      'Hasta dos semanas desde que recibimos el cuestionario previo hasta la reunión de presentación, y hasta tres si el negocio tiene varias áreas o sedes. De tu tiempo te pedimos unos 15 minutos para el cuestionario, una reunión de descubrimiento de hora y media a dos horas y una reunión de presentación de una hora.',
  },
  {
    question: '¿Necesito saber de tecnología?',
    answer:
      'No. En la reunión hablamos de cómo trabajáis, no de herramientas. El documento está pensado para quien decide en el negocio, no para un técnico.',
  },
  {
    question: '¿Tiene sentido para una empresa pequeña?',
    answer:
      'Sí, si hay algo concreto que te quita tiempo o te hace perder clientes. La profundidad del diagnóstico se ajusta al tamaño del negocio. Y si la conclusión honesta es que la IA todavía no te compensa, te lo decimos.',
  },
  {
    question: '¿Revisáis el RGPD y el AI Act?',
    answer:
      'Sí. Revisamos qué herramientas de IA puedes usar y con qué configuración, qué datos no deben salir hacia una IA de terceros y qué te pide el Reglamento europeo de IA (AI Act) según el uso que le des. Cuando nosotros accedemos a datos personales, trabajamos con un contrato de encargo de tratamiento (art. 28 del RGPD). Es claridad técnica y de uso, no asesoramiento jurídico: si tu caso lo necesita, te lo diremos para que lo revises con tu abogado.',
  },
  {
    question: '¿Y si la conclusión es que no necesito IA?',
    answer:
      'Entonces te lo decimos así. El diagnóstico puede concluir "todavía no", y esa respuesta también vale: sabes a qué atenerte y no gastas en algo que no te sirve.',
  },
]
