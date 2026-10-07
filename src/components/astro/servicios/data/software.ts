/**
 * software.ts: datos de /servicios/software-a-medida (Software a medida y
 * migraciones).
 *
 * Dolor 3 de la estrategia: "Mis herramientas se han quedado cortas". Recoge
 * lo que decia la pagina de software anterior (herramienta a medida del
 * proceso, conexion con lo que ya usas, IA solo donde suma, sin caja negra) y
 * suma las migraciones de datos entre sistemas que la estrategia pone en
 * Construir. Sin plazos ni cifras.
 */
import type { ServicePageData } from './types'

export const SOFTWARE_SERVICE: ServicePageData = {
  slug: 'software-a-medida',
  shortName: 'Software a medida y migraciones',
  seo: {
    title: 'Software a medida y migración de datos en Málaga | Zanovix',
    description:
      'Software a medida y migración de datos en Málaga: herramientas hechas para cómo trabaja tu empresa y tus datos pasados de un sistema a otro con orden.',
  },
  schema: {
    name: 'Software a medida y migración de datos',
    serviceType: 'Desarrollo de software a medida y migración de datos entre sistemas',
    description:
      'Herramientas de software hechas a medida del proceso real de la empresa, conectadas con lo que ya usa, con IA integrada solo donde ahorra trabajo. Incluye la migración de datos desde hojas de cálculo o sistemas antiguos al sistema nuevo.',
  },
  hero: {
    title: 'Software a medida y migración de datos en Málaga.',
    lede: 'Herramientas hechas para cómo trabaja tu empresa, no plantillas a las que te toca adaptarte. Y cuando toca cambiar de sistema, pasamos tus datos de uno a otro con orden.',
  },
  situations: [
    'El negocio ha crecido y sigue sostenido por hojas de cálculo sueltas.',
    'Usáis un programa que no encaja con cómo trabajáis de verdad.',
    'Quieres cambiar de sistema y no sabes qué pasará con tus datos.',
  ],
  build: {
    lede: 'No te hace falta un programa enorme. Te hace falta uno que encaje con tu manera de trabajar.',
    items: [
      {
        name: 'Herramientas a medida de tu proceso',
        desc: 'Una aplicación hecha para tu forma de trabajar, no una plantilla a la que te toque adaptarte.',
      },
      {
        name: 'Conectada con lo que ya usas',
        desc: 'Tu correo, tus hojas de cálculo o tu programa de gestión, para que no haya doble tecleo.',
      },
      {
        name: 'IA por dentro, solo si suma',
        desc: 'Donde ahorra trabajo la integramos; donde no aporta, la dejamos fuera.',
      },
      {
        name: 'Migración de datos entre sistemas',
        desc: 'Pasamos tus datos de las hojas de cálculo o del programa antiguo al nuevo, ordenados para que puedas seguir trabajando con ellos.',
      },
      {
        name: 'Sin cajas negras',
        desc: 'Código que entendemos, mantenemos y te podemos explicar, sin dejarte atado a algo que solo nosotros sabemos tocar.',
      },
    ],
  },
  faq: [
    {
      question: '¿Cuánto cuesta un software a medida?',
      answer:
        'Depende de lo que haga falta construir. Antes de empezar te damos una propuesta con el alcance y un precio cerrado, para que sepas lo que pagas antes de comprometerte.',
    },
    {
      question: '¿No me sirve un programa estándar?',
      answer:
        'A veces sí, y entonces te lo decimos. Lo hecho a medida tiene sentido cuando tu proceso es concreto y lo estándar te obliga a trabajar como no quieres.',
    },
    {
      question: '¿Qué pasa con mis datos al cambiar de sistema?',
      answer:
        'Antes de mover nada vemos qué datos tienes, dónde están y cómo deben quedar en el sistema nuevo. Cuando nosotros accedemos a datos personales, trabajamos con un contrato de encargo de tratamiento (art. 28 del RGPD).',
    },
    {
      question: '¿Me quedo atado a vosotros?',
      answer:
        'No es lo que buscamos. Lo que construimos se queda contigo y se puede explicar. Si quieres que lo mantengamos y lo mejoremos, lo hacemos con un acompañamiento mensual.',
    },
  ],
  finalCta: {
    title: '¿Qué herramienta se te ha quedado corta?',
    lede: 'Cuéntanos con qué trabajáis hoy y dónde se atasca. Si no tienes claro por dónde empezar, empieza por el diagnóstico.',
  },
  contactOrigin: 'servicio-software',
}
